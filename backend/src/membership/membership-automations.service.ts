import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { PrismaService } from '../prisma/prisma.service';
import { NotificationsService } from '../notifications/notifications.service';
import { MailService } from '../mail/mail.service';

@Injectable()
export class MembershipAutomationsService {
  private readonly logger = new Logger(MembershipAutomationsService.name);

  constructor(
    private prisma: PrismaService,
    private notifications: NotificationsService,
    private mail: MailService,
  ) {}

  // Her gün gece yarısı çalışır (Örn: 00:00)
  @Cron(CronExpression.EVERY_DAY_AT_MIDNIGHT)
  async handleMembershipExpiries() {
    this.logger.log('Kontrol Başlatıldı: Üyelik Bitiş Tarihleri taranıyor...');

    const now = new Date();
    
    // Hatırlatma yapılacak günler
    const reminderDays = [7, 3, 1];

    for (const days of reminderDays) {
      const targetDateStart = new Date();
      targetDateStart.setDate(now.getDate() + days);
      targetDateStart.setHours(0, 0, 0, 0);

      const targetDateEnd = new Date();
      targetDateEnd.setDate(now.getDate() + days);
      targetDateEnd.setHours(23, 59, 59, 999);

      const companies = await this.prisma.company.findMany({
        where: {
          membershipExpiresAt: {
            gte: targetDateStart,
            lte: targetDateEnd,
          },
        },
      });

      for (const company of companies) {
        await this.processExpiryReminder(company, days);
      }
    }

    this.logger.log('Kontrol Tamamlandı.');
  }

  private async processExpiryReminder(company: any, daysLeft: number) {
    const message = `Platform üyeliğinizin sona ermesine ${daysLeft} gün kaldı. Hizmet kesintisi yaşamamak için lütfen yenileyin.`;
    
    // 1. Sistem içi bildirim oluştur
    await this.notifications.create({
      companyId: company.id,
      type: 'MEMBERSHIP_EXPIRY',
      message: message,
    });

    // 2. E-posta gönder (Simülasyon)
    await this.mail.sendMembershipExpiryReminder(
      company.email,
      company.name,
      daysLeft
    );

    this.logger.log(`Bildirim Gönderildi: ${company.name} (${daysLeft} gün kaldı)`);
  }

  // Test amaçlı manuel tetikleme (Opsiyonel)
  async triggerManualCheck() {
    return this.handleMembershipExpiries();
  }
}
