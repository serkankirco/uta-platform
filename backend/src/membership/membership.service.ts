import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class MembershipService {
  constructor(private prisma: PrismaService) {}

  async upgradeMembership(companyId: string, planId: string) {
    const plan = await this.prisma.membershipPlan.findUnique({
      where: { id: planId },
    });

    if (!plan) {
      throw new NotFoundException('Seçilen üyelik planı bulunamadı.');
    }

    // Calculate expiry date (e.g., +30 days for monthly)
    const expiresAt = new Date();
    if (plan.interval === 'YEARLY') {
      expiresAt.setFullYear(expiresAt.getFullYear() + 1);
    } else {
      expiresAt.setMonth(expiresAt.getMonth() + 1);
    }

    // Update company membership
    const updatedCompany = await this.prisma.company.update({
      where: { id: companyId },
      data: {
        membershipType: plan.name,
        membershipExpiresAt: expiresAt,
      },
      select: {
        id: true,
        email: true,
        name: true,
        membershipType: true,
        membershipExpiresAt: true,
      }
    });

    // Create a notification
    await this.prisma.notification.create({
      data: {
        companyId,
        type: 'MEMBERSHIP_UPGRADE',
        message: `Tebrikler! Üyeliğiniz ${plan.name} olarak güncellendi. Geçerlilik: ${expiresAt.toLocaleDateString('tr-TR')}`,
      },
    });

    return updatedCompany;
  }

  async getMembershipStatus(companyId: string) {
    const company = await this.prisma.company.findUnique({
      where: { id: companyId },
      select: {
        membershipType: true,
        membershipExpiresAt: true,
      },
    });

    if (!company) {
      throw new NotFoundException('Firma bulunamadı.');
    }

    const isExpired = company.membershipExpiresAt ? new Date() > new Date(company.membershipExpiresAt) : false;

    return {
      ...company,
      isExpired,
      isActive: company.membershipType && !isExpired,
    };
  }
}
