import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class OrdersService {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: {
    bidId: string;
    postId: string;
    buyerId: string;
    sellerId: string;
    amount: number;
    currency: string;
  }) {
    return this.prisma.order.create({
      data: {
        ...data,
        status: 'PAID',
      },
      include: {
        bid: true,
        post: true,
        buyer: true,
        seller: true,
      }
    });
  }

  async findAll() {
    return this.prisma.order.findMany({
      include: {
        bid: {
          include: {
            company: true
          }
        },
        post: true,
        buyer: true,
        seller: true,
      },
      orderBy: { createdAt: 'desc' }
    });
  }

  async updateStatus(id: string, status: string) {
    return this.prisma.order.update({
      where: { id },
      data: { status },
      include: {
        bid: true,
        post: true,
        buyer: true,
        seller: true,
      }
    });
  }
}
