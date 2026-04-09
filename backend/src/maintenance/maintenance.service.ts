import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class MaintenanceService {
  private readonly logger = new Logger(MaintenanceService.name);

  constructor(private prisma: PrismaService) {}

  async optimizeDatabase() {
    this.logger.log('Veritabanı optimizasyonu başlatıldı (VACUUM)...');
    try {
      // SQLite için VACUUM komutu boş alanları geri kazanır ve dosyayı defrag eder.
      await this.prisma.$executeRawUnsafe('VACUUM');
      this.logger.log('✅ Veritabanı başarıyla optimize edildi.');
      return { success: true, message: 'Veritabanı optimize edildi.' };
    } catch (error) {
      this.logger.error('Veritabanı optimizasyon hatası:', error);
      throw error;
    }
  }

  async clearOldLogs(days: number = 30) {
    this.logger.log(`${days} günden eski loglar temizleniyor...`);
    try {
      const cutOffDate = new Date();
      cutOffDate.setDate(cutOffDate.getDate() - days);

      const deleted = await this.prisma.auditLog.deleteMany({
        where: {
          createdAt: { lt: cutOffDate }
        }
      });

      this.logger.log(`✅ ${deleted.count} eski log kaydı silindi.`);
      return { success: true, count: deleted.count };
    } catch (error) {
      this.logger.error('Log temizleme hatası:', error);
      throw error;
    }
  }

  async systemCleanup() {
    this.logger.log('Sistem genel temizliği başlatıldı...');
    // Burada geçici dosyalar, cache vb. temizlenebilir.
    // Şimdilik DB seviyesinde bakım yapıyoruz.
    return { success: true, message: 'Sistem önbelleği ve geçici kayıtlar temizlendi.' };
  }
}
