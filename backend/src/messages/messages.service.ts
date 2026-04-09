import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { SendMessageDto } from './dto/send-message.dto';

@Injectable()
export class MessagesService {
  constructor(private readonly prisma: PrismaService) {}

  async send(senderId: string, dto: SendMessageDto) {
    // 0. Validation
    if (!senderId || senderId === 'undefined' || !dto.receiverId || dto.receiverId === 'undefined') {
      throw new BadRequestException('Gönderici veya alıcı kimliği eksik or geçersiz.');
    }
    let conversation = await this.prisma.conversation.findFirst({
      where: {
        AND: [
          { participants: { some: { id: senderId } } },
          { participants: { some: { id: dto.receiverId } } },
        ],
      },
    });

    // 2. If not, create it
    if (!conversation) {
      conversation = await this.prisma.conversation.create({
        data: {
          participants: {
             connect: [{ id: senderId }, { id: dto.receiverId }]
          }
        }
      });
    }

    // 3. Create the message
    const message = await this.prisma.message.create({
      data: {
        content: dto.content,
        senderId,
        conversationId: conversation.id,
      },
      include: {
        sender: {
          select: { name: true, logoUrl: true }
        }
      }
    });

    // 4. Update the conversation's updatedAt timestamp to bring it to the top
    await this.prisma.conversation.update({
      where: { id: conversation.id },
      data: { updatedAt: new Date() }
    });

    return message;
  }

  async getConversations(companyId: string) {
    const convs = await this.prisma.conversation.findMany({
      where: {
        participants: { some: { id: companyId } }
      },
      include: {
        participants: {
          where: { id: { not: companyId } },
          select: { id: true, name: true, logoUrl: true, sector: true }
        },
        messages: {
          orderBy: { createdAt: 'desc' },
          take: 1,
        }
      },
      orderBy: { updatedAt: 'desc' }
    });

    return convs.map(c => ({
      id: c.id,
      updatedAt: c.updatedAt,
      otherCompany: c.participants[0],
      lastMessage: c.messages[0] || null
    }));
  }

  async getMessages(conversationId: string, companyId: string) {
    // Verify participation
    const conversation = await this.prisma.conversation.findUnique({
      where: { id: conversationId },
      include: { participants: true }
    });

    if (!conversation || !conversation.participants.some(p => p.id === companyId)) {
      throw new NotFoundException('Konuşma bulunamadı');
    }

    return this.prisma.message.findMany({
      where: { conversationId },
      orderBy: { createdAt: 'asc' },
      include: {
        sender: {
          select: { id: true, name: true, logoUrl: true }
        }
      }
    });
  }
}
