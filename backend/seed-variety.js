const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log('--- Seeding Variety Data ---');

  // Create companies
  const companies = [
    {
      id: 'aselsan-id',
      name: 'Aselsan A.Ş.',
      email: 'info@aselsan.com.tr',
      password: 'demo',
      taxNumber: '1111111111',
      sector: 'Savunma & Elektronik',
      status: 'APPROVED',
      rating: 4.9,
      logoUrl: 'https://aselsan.com/tr/Hakkimizda/Kurumsal/AselsanHakkinda/PublishingImages/Logo_Yeni.png'
    },
    {
      id: 'roketsan-id',
      name: 'Roketsan',
      email: 'info@roketsan.com.tr',
      password: 'demo',
      taxNumber: '2222222222',
      sector: 'Uzay & Havacılık',
      status: 'APPROVED',
      rating: 4.7,
      logoUrl: 'https://www.roketsan.com.tr/assets/images/roketsan-logo.svg'
    },
    {
      id: 'tusas-id',
      name: 'TUSAŞ',
      email: 'info@tusas.com.tr',
      password: 'demo',
      taxNumber: '3333333333',
      sector: 'Havacılık',
      status: 'APPROVED',
      rating: 4.8,
      logoUrl: 'https://www.tusas.com/assets/images/tusas-logo.svg'
    }
  ];

  for (const c of companies) {
    await prisma.company.upsert({
      where: { email: c.email },
      update: {},
      create: c
    });
    console.log(`Company upserted: ${c.name}`);
  }

  // Create posts for these companies
  const posts = [
    {
      id: 'post-aselsan-1',
      title: 'PCB Üretim ve Dizgi Hizmeti',
      type: 'DEMAND',
      content: 'Savunma projelerimizde kullanılacak high-precision PCB kartların üretimi ve SMD dizgisi için yetkin alt yükleniciler aranıyor.',
      category: 'technology',
      companyId: 'aselsan-id'
    },
    {
      id: 'post-roketsan-1',
      title: 'Titanyum Parça İşleme (5 Eksen CNC)',
      type: 'DEMAND',
      content: 'Havacılık standartlarına uygun titanyum parçalarımızın üretilmesi gerekmektedir. AS9100 sertifikası zorunludur.',
      category: 'logistics',
      companyId: 'roketsan-id'
    },
    {
      id: 'post-tusas-1',
      title: 'Kompozit Hammadde Tedariği',
      type: 'DEMAND',
      content: 'Karbon fiber ve epoksi reçine sistemleri için toplu alım yapılacaktır. Uzun süreli sözleşme planlanıyor.',
      category: 'logistics',
      companyId: 'tusas-id'
    }
  ];

  for (const p of posts) {
    await prisma.post.upsert({
      where: { id: p.id },
      update: { companyId: p.companyId },
      create: p
    });
    console.log(`Post upserted: ${p.title} (Owned by: ${p.companyId})`);
  }

  // Find Gedik Holding
  const gedik = await prisma.company.findFirst({ where: { name: { contains: 'Gedik' } } });
  if (gedik) {
    // Distribute some bids if they exist
    const bids = await prisma.bid.findMany({ where: { companyId: gedik.id } });
    if (bids.length > 0) {
      console.log(`Found ${bids.length} bids for Gedik. Distributing to new posts...`);
      for (let i = 0; i < bids.length; i++) {
        const targetPost = posts[i % posts.length];
        await prisma.bid.update({
          where: { id: bids[i].id },
          data: { postId: targetPost.id }
        });
      }
    }
  }

  console.log('--- Seeding Completed ---');
}

main()
  .catch(e => console.error(e))
  .finally(() => prisma.$disconnect());
