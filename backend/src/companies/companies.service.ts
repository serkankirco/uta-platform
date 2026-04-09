import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class CompaniesService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    return this.prisma.company.findMany({
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string) {
    return this.prisma.company.findUnique({
      where: { id },
    });
  }

  async update(id: string, data: any) {
    // Vergi numarası güncellenemez, filtrele
    const { taxId, status, id: _, ...updateData } = data;
    return this.prisma.company.update({
      where: { id },
      data: updateData,
    });
  }

  async updateStatus(id: string, status: string) {
    return this.prisma.company.update({
      where: { id },
      data: { status },
    });
  }

  async getStats() {
    const totalCompanies = await this.prisma.company.count();
    const pendingApprovals = await this.prisma.company.count({
      where: { status: 'PENDING_APPROVAL' },
    });
    
    // Calculate total volume from completed orders
    const orders = await this.prisma.order.findMany({
      where: { status: 'PAID' },
      select: { amount: true },
    });
    const totalVolume = orders.reduce((sum, order) => sum + order.amount, 0);
    
    const activeTrades = await this.prisma.order.count({
      where: { status: { in: ['PAID', 'SHIPPING'] } },
    });

    const proMembers = await this.prisma.company.count({
      where: {
        membershipType: { not: null },
      },
    });

    return {
      totalCompanies,
      pendingApprovals,
      totalVolume,
      activeTrades,
      proMembers,
    };
  }
}
