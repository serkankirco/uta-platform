import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePostDto } from './dto/create-post.dto';

@Injectable()
export class PostsService {
  constructor(private prisma: PrismaService) {}

  async create(createPostDto: CreatePostDto) {
    let targetCompanyId = createPostDto.companyId;
    
    // MVP: Eğer companyId gelmezse veya MVP_DEMO_COMPANY gelirse veritabanındaki ilk firmayı kullan
    if (!targetCompanyId || targetCompanyId === 'MVP_DEMO_COMPANY') {
      const defaultCompany = await this.prisma.company.findFirst();
      if (!defaultCompany) {
        throw new Error('Veritabanında hiç firma yok, lütfen önce kayıt olun.');
      }
      targetCompanyId = defaultCompany.id;
    }

    return this.prisma.post.create({
      data: {
        title: createPostDto.title,
        type: createPostDto.type,
        content: createPostDto.content,
        category: createPostDto.category,
        budgetRange: createPostDto.budgetRange,
        mediaUrl: createPostDto.mediaUrl,
        companyId: targetCompanyId,
      },
    });
  }

  async findAll(category?: string, search?: string) {
    const where: any = {};
    
    if (category && category !== 'all' && category !== 'null') {
      where.category = {
        contains: category,
      };
    }

    if (search && search.trim() !== '') {
      where.OR = [
        { title: { contains: search } },
        { content: { contains: search } }
      ];
    }

    return this.prisma.post.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      include: {
        company: {
          select: {
            id: true,
            name: true,
            logoUrl: true,
            sector: true
          }
        }
      }
    });
  }
}

