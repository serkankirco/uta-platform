const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcrypt');
const prisma = new PrismaClient();

async function seed() {
  try {
    const hashedPassword = await bcrypt.hash('password123', 10);
    const company = await prisma.company.create({
      data: {
        name: 'Gedik Holding A.Ş.',
        email: 'info@gedik.com.tr',
        password: hashedPassword,
        taxNumber: '1234567890',
        sector: 'Savunma & Uzay',
        status: 'APPROVED',
        rating: 4.8,
        logoUrl: 'https://www.gedik.com.tr/wp-content/themes/gedik-holding/assets/img/logo.png'
      }
    });

    console.log('Firma Oluşturuldu:', company);
    console.log('Profil URL:', `http://localhost:3001/companies/${company.id}`);

    // İlk ilanı ekle
    const post = await prisma.post.create({
        data: {
            title: 'Hassas Titanyum Valfler - 7X Serisi',
            type: 'DEMAND',
            content: 'Uçak motorları için yüksek hassasiyetli titanyum valf tedariği.',
            category: 'Havacılık',
            companyId: company.id
        }
    });
    console.log('İlan Oluşturuldu:', post.id);

  } catch (err) {
    console.error(err);
  } finally {
    await prisma.$disconnect();
  }
}

seed();
