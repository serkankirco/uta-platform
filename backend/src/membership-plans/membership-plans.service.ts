import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class MembershipPlansService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    return this.prisma.membershipPlan.findMany({
      orderBy: { price: 'asc' },
    });
  }

  async findOne(id: string) {
    return this.prisma.membershipPlan.findUnique({
      where: { id },
    });
  }

  async create(data: { name: string; price: number; interval: string; features: string }) {
    return this.prisma.membershipPlan.create({
      data,
    });
  }

  async update(id: string, data: { name?: string; price?: number; interval?: string; features?: string; isActive?: boolean }) {
    return this.prisma.membershipPlan.update({
      where: { id },
      data,
    });
  }

  async remove(id: string) {
    return this.prisma.membershipPlan.delete({
      where: { id },
    });
  }
}
