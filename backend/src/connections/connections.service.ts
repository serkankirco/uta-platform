import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { NotificationsService } from '../notifications/notifications.service';

@Injectable()
export class ConnectionsService {
  constructor(
    private prisma: PrismaService,
    private notificationsService: NotificationsService
  ) {}

  async sendRequest(senderId: string, receiverId: string) {
    if (senderId === receiverId) {
      throw new BadRequestException('Kendi firmanıza bağlantı isteği gönderemezsiniz.');
    }

    const existing = await this.prisma.connection.findUnique({
      where: {
        senderId_receiverId: { senderId, receiverId },
      },
    });

    if (existing) {
      throw new BadRequestException('Bu bağlantı isteği zaten mevcut veya bağlantı zaten kurulmuş.');
    }

    const connection = await this.prisma.connection.create({
      data: {
        senderId,
        receiverId,
        status: 'PENDING',
      },
      include: {
        sender: true
      }
    });

    // BİLDİRİM: Alıcıya yeni bağlantı isteği geldiğini bildir
    await this.notificationsService.create({
      companyId: receiverId,
      type: 'CONNECTION_REQUESTED',
      message: `${connection.sender.name} sizinle bağlantı kurmak istiyor.`
    });

    return connection;
  }

  async respondToRequest(connectionId: string, status: 'ACCEPTED' | 'REJECTED') {
    const connection = await this.prisma.connection.update({
      where: { id: connectionId },
      data: { status },
      include: {
        receiver: true
      }
    });

    if (status === 'ACCEPTED') {
      // BİLDİRİM: İsteği gönderene kabul edildiğini bildir
      await this.notificationsService.create({
        companyId: connection.senderId,
        type: 'CONNECTION_ACCEPTED',
        message: `${connection.receiver.name} bağlantı isteğinizi kabul etti.`
      });
    }

    return connection;
  }

  async getMyNetwork(companyId: string) {
    const connections = await this.prisma.connection.findMany({
      where: {
        OR: [
          { senderId: companyId, status: 'ACCEPTED' },
          { receiverId: companyId, status: 'ACCEPTED' },
        ],
      },
      include: {
        sender: true,
        receiver: true,
      },
    });

    return connections.map(conn => 
      conn.senderId === companyId ? conn.receiver : conn.sender
    );
  }

  async getPendingRequests(companyId: string) {
    return this.prisma.connection.findMany({
      where: {
        receiverId: companyId,
        status: 'PENDING',
      },
      include: {
        sender: true,
      },
    });
  }

  async getSuggestions(companyId: string) {
    // Basic logic: Companies you are not connected to
    const existingConnections = await this.prisma.connection.findMany({
      where: {
        OR: [{ senderId: companyId }, { receiverId: companyId }],
      },
    });

    const connectedIds = existingConnections.map(c => 
      c.senderId === companyId ? c.receiverId : c.senderId
    );

    return this.prisma.company.findMany({
      where: {
        id: { notIn: [...connectedIds, companyId] },
        status: 'APPROVED', // Assuming active companies only
      },
      take: 6,
    });
  }
}
