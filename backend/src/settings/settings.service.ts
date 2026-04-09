import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class SettingsService {
  constructor(private prisma: PrismaService) {}

  async getCategories() {
    return this.prisma.category.findMany({ orderBy: { name: 'asc' } });
  }

  async createCategory(name: string) {
    const slug = name.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '');
    return this.prisma.category.create({ data: { name, slug } });
  }

  async deleteCategory(id: string) {
    return this.prisma.category.delete({ where: { id } });
  }

  async getSectors() {
    return this.prisma.sector.findMany({ orderBy: { name: 'asc' } });
  }

  async createSector(name: string) {
    return this.prisma.sector.create({ data: { name } });
  }

  async deleteSector(id: string) {
    return this.prisma.sector.delete({ where: { id } });
  }

  async getConfig() {
    return this.prisma.systemConfig.findMany();
  }

  async setConfig(key: string, value: string) {
    return this.prisma.systemConfig.upsert({
      where: { key },
      update: { value },
      create: { key, value },
    });
  }
}
