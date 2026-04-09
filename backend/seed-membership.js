const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log('Membership paketleri yükleniyor...');

  const plans = [
    {
      name: 'Standart',
      price: 0,
      interval: 'YEARLY',
      features: JSON.stringify(['Temel İlan Verme', 'Sınırlı Teklif (Günde 3)', 'Genel Sektör Akışı', 'Firma Profili'])
    },
    {
      name: 'Pro',
      price: 1499,
      interval: 'MONTHLY',
      features: JSON.stringify(['Öncelikli İlanlar', 'Sınırsız Teklif', 'Gelişmiş Pazar Analizi', 'PRO Rozeti', 'Doğrulanmış Firma Statüsü'])
    },
    {
      name: 'Enterprise',
      price: 4999,
      interval: 'YEARLY',
      features: JSON.stringify(['Tüm Pro Özellikleri', 'Özel Hesap Yöneticisi', 'API Erişimi', 'Toplu İlan Yönetimi', 'VIP Destek Hattı'])
    }
  ];

  for (const plan of plans) {
    await prisma.membershipPlan.upsert({
      where: { name: plan.name },
      update: plan,
      create: plan,
    });
  }

  console.log('✅ Membership paketleri başarıyla yüklendi!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
