import { Injectable, Logger } from '@nestjs/common';

@Injectable()
export class MailService {
  private readonly logger = new Logger(MailService.name);

  async sendMembershipExpiryReminder(email: string, companyName: string, daysLeft: number) {
    const subject = `Üyelik Bildirimi: ${daysLeft} Gün Kaldı`;
    const message = `Sayın ${companyName} yetkilisi, platform üyeliğinizin sona ermesine ${daysLeft} gün kalmıştır. Hizmet kesintisi yaşamamak için lütfen üyeliğinizi yenileyin.`;
    
    // SMTP entegrasyonu BURAYA gelecek
    this.logger.log(`[MAIL SIMULATION] To: ${email} | Subject: ${subject} | Content: ${message}`);
    
    return true;
  }

  async sendWelcomeMembership(email: string, companyName: string, planName: string) {
    const subject = `UTA Platformuna Hoş Geldiniz!`;
    const message = `Tebrikler ${companyName}! ${planName} üyeliğiniz başarıyla aktif edilmiştir. Artık tüm ayrıcalıklı özelliklerden faydalanabilirsiniz.`;
    
    this.logger.log(`[MAIL SIMULATION] To: ${email} | Subject: ${subject} | Content: ${message}`);
    
    return true;
  }
}
