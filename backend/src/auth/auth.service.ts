import { Injectable, BadRequestException, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { RegisterCompanyDto } from './dto/register-company.dto';
import { LoginDto } from './dto/login.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(private readonly prisma: PrismaService) {}

  async registerCompany(dto: RegisterCompanyDto) {
    const existing = await this.prisma.company.findFirst({
      where: {
        OR: [{ email: dto.email }, { taxNumber: dto.taxNumber }],
      },
    });
    if (existing) {
      throw new BadRequestException('E-posta ya da vergi numarası zaten kayıtlı');
    }

    const hashed = await bcrypt.hash(dto.password, 10);

    const company = await this.prisma.company.create({
      data: {
        name: dto.companyName,
        email: dto.email,
        taxNumber: dto.taxNumber,
        password: hashed,
        sector: dto.sector,
      },
    });

    const { password, ...safe } = company;
    return safe;
  }

  async login(dto: LoginDto) {
    const company = await this.prisma.company.findUnique({
      where: { email: dto.email },
    });

    if (!company) {
      throw new UnauthorizedException('E-posta veya şifre hatalı');
    }

    const isMatch = await bcrypt.compare(dto.password, company.password);
    if (!isMatch) {
      throw new UnauthorizedException('E-posta veya şifre hatalı');
    }

    const { password, ...safe } = company;
    return safe;
  }

  async adminLogin(dto: LoginDto) {
    const admin = await this.prisma.adminUser.findUnique({
      where: { email: dto.email },
    });

    if (!admin) {
      // Create a default root admin if it doesn't exist just for the demo purposes
      if (dto.email === 'root@uta.gov.tr' && dto.password === 'root1234') {
        const hashed = await bcrypt.hash(dto.password, 10);
        const newAdmin = await this.prisma.adminUser.create({
          data: {
            email: dto.email,
            password: hashed,
            name: 'Root Admin',
            role: 'ROOT',
          }
        });
        const { password: p, ...safeAdmin } = newAdmin;
        return safeAdmin;
      }
      throw new UnauthorizedException('Admin kimliği veya şifre hatalı');
    }

    const isMatch = await bcrypt.compare(dto.password, admin.password);
    if (!isMatch) {
      throw new UnauthorizedException('Admin kimliği veya şifre hatalı');
    }

    const { password, ...safe } = admin;
    return safe;
  }
}

