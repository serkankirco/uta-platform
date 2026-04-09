import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AuditLogsService {
  constructor(private prisma: PrismaService) {}

  async createLog(action: string, entity: string, entityId: string, details: string, adminId: string = 'root') {
    return this.prisma.auditLog.create({
      data: {
        action,
        entity,
        entityId,
        details,
        adminId,
      },
    });
  }

  async getRecentLogs(limit: number = 20) {
    return this.prisma.auditLog.findMany({
      orderBy: { createdAt: 'desc' },
      take: limit,
    });
  }
}
