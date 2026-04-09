import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class DocumentsService {
  constructor(private prisma: PrismaService) {}

  async create(data: { title: string; type: string; fileUrl: string; companyId: string }) {
    return this.prisma.document.create({
      data,
    });
  }

  async findByCompany(companyId: string) {
    return this.prisma.document.findMany({
      where: { companyId },
      orderBy: { createdAt: 'desc' },
    });
  }

  async remove(id: string, companyId: string) {
    const doc = await this.prisma.document.findUnique({
      where: { id },
    });

    if (!doc || doc.companyId !== companyId) {
      throw new NotFoundException('Belge bulunamadı veya yetkiniz yok.');
    }

    return this.prisma.document.delete({
      where: { id },
    });
  }

  async verify(id: string) {
    return this.prisma.document.update({
      where: { id },
      data: { status: 'VERIFIED' },
    });
  }
}
