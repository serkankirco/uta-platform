const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcrypt');

async function main() {
  const prisma = new PrismaClient();
  try {
    const hash = await bcrypt.hash('root1234', 10);
    const admin = await prisma.adminUser.upsert({
      where: { email: 'root@uta.gov.tr' },
      update: {
        password: hash
      },
      create: {
        email: 'root@uta.gov.tr',
        password: hash,
        name: 'Root Admin',
        role: 'ROOT',
      }
    });
    console.log('✅ Admin olusturuldu:', admin.email);
  } catch(e) {
    console.error('❌ Hata:', e.message);
  } finally {
    await prisma.$disconnect();
    process.exit(0);
  }
}

main();
