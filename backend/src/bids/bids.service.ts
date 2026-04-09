import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBidDto } from './dto/create-bid.dto';
import { NotificationsService } from '../notifications/notifications.service';

@Injectable()
export class BidsService {
  constructor(
    private prisma: PrismaService,
    private notificationsService: NotificationsService
  ) {}

  async create(createBidDto: CreateBidDto) {
    try {
      let targetCompanyId = createBidDto.companyId;
      
      console.log('[BidsService] Creating bid with data:', { 
        postId: createBidDto.postId, 
        companyId: targetCompanyId, 
        amount: createBidDto.amount 
      });

      // 1. Post Kontrolü (Foreign Key P2003 Önlemi)
      const post = await this.prisma.post.findUnique({ 
        where: { id: createBidDto.postId },
        include: { company: true }
      });

      if (!post) {
        console.warn(`[BidsService] Post not found: ${createBidDto.postId}`);
        throw new Error('İlan bulunamadı. Lütfen sayfayı yenileyip tekrar deneyin.');
      }

      // 2. Company Kontrolü & Fallback
      if (!targetCompanyId || targetCompanyId === 'null' || targetCompanyId === 'undefined' || targetCompanyId === 'MVP_DEMO_COMPANY') {
        const defaultCompany = await this.prisma.company.findFirst();
        if (!defaultCompany) {
          throw new Error('Veritabanında hiç firma yok, lütfen önce kayıt olun.');
        }
        targetCompanyId = defaultCompany.id;
        console.log('[BidsService] Using fallback defaultCompanyId:', targetCompanyId);
      } else {
        const company = await this.prisma.company.findUnique({ where: { id: targetCompanyId } });
        if (!company) {
          console.warn(`[BidsService] Company not found for ID: ${targetCompanyId}`);
          throw new Error('Firma oturumu geçersiz. Lütfen tekrar giriş yapın.');
        }
      }

      const bid = await this.prisma.bid.create({
        data: {
          amount: createBidDto.amount,
          currency: createBidDto.currency || 'TRY',
          note: createBidDto.note,
          postId: createBidDto.postId,
          companyId: targetCompanyId,
          deliveryTime: createBidDto.deliveryTime,
          paymentTerms: createBidDto.paymentTerms,
          unit: createBidDto.unit,
        },
        include: { company: true }
      });

      // BİLDİRİM: İlan sahibine yeni teklif geldiğini bildir
      await this.notificationsService.create({
        companyId: post.companyId,
        type: 'BID_RECEIVED',
        message: `${bid.company.name} firmanızın '${post.title}' ilanına yeni bir teklif verdi.`
      });

      return bid;
    } catch (error) {
      console.error('[BidsService] CREATE ERROR:', error.message);
      throw error;
    }
  }

  // Kullanıcının veya ilanın tekliflerini çekmek için
  async findAll(companyId?: string) {
    const whereClause = companyId ? { companyId } : {};
    return this.prisma.bid.findMany({
      where: whereClause,
      include: {
        post: {
          include: {
            company: true
          }
        },
        company: true
      },
      orderBy: {
        createdAt: 'desc'
      }
    });
  }

  async updateCounter(id: string, counterAmount: number, counterNote?: string) {
    console.log(`[BidsService] Updating counter for ID: ${id}`, { counterAmount, counterNote });
    const bid = await this.prisma.bid.update({
      where: { id },
      data: {
        status: 'COUNTERED',
        counterAmount,
        counterNote,
      },
      include: {
         post: true,
         company: true
      }
    });

    // BİLDİRİM: Teklif verene karşı teklif geldiğini bildir
    await this.notificationsService.create({
      companyId: bid.companyId,
      type: 'BID_COUNTERED',
      message: `'${bid.post.title}' ilanına verdiğiniz teklife karşı teklif geldi: ${counterAmount} ${bid.currency}`
    });

    return bid;
  }

  async updateStatus(id: string, status: string) {
    console.log(`[BidsService] Updating status for ID: ${id} to ${status}`);
    const bid = await this.prisma.bid.update({
      where: { id },
      data: { status },
      include: {
        post: true,
        company: true
      }
    });

    // BİLDİRİM: Statü değiştiğinde teklif sahibine haber ver
    const statusMap: any = {
      'ACCEPTED': 'KABUL EDİLDİ',
      'REJECTED': 'REDDEDİLDİ'
    };

    await this.notificationsService.create({
      companyId: bid.companyId,
      type: `BID_${status}`,
      message: `'${bid.post.title}' ilanına verdiğiniz teklif ${statusMap[status] || status} olarak güncellendi.`
    });

    return bid;
  }

  async remove(id: string) {
    console.log(`[BidsService] Removing bid with ID: ${id}`);
    return this.prisma.bid.delete({
      where: { id }
    });
  }
}
