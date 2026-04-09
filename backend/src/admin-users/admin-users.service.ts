import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AdminUsersService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    return this.prisma.adminUser.findMany({
      orderBy: { createdAt: 'desc' },
    });
  }

  async create(data: any) {
    return this.prisma.adminUser.create({
      data: {
        ...data,
        password: 'password123', // Default password for now
      },
    });
  }

  async update(id: string, data: any) {
    return this.prisma.adminUser.update({
      where: { id },
      data,
    });
  }

  async delete(id: string) {
    return this.prisma.adminUser.delete({
      where: { id },
    });
  }
}
