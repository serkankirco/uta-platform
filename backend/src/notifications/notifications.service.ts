import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class NotificationsService {
  constructor(private prisma: PrismaService) {}

  async create(data: { companyId: string; type: string; message: string }) {
    return this.prisma.notification.create({ data });
  }

  async findByCompany(companyId: string) {
    return this.prisma.notification.findMany({
      where: { companyId },
      orderBy: { createdAt: 'desc' },
      take: 20
    });
  }

  async markAsRead(id: string) {
    return this.prisma.notification.update({
      where: { id },
      data: { isRead: true }
    });
  }

  async markAllAsRead(companyId: string) {
    return this.prisma.notification.updateMany({
      where: { companyId, isRead: false },
      data: { isRead: true }
    });
  }
}
