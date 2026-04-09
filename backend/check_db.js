const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function check() {
  const bids = await prisma.bid.findMany({
    include: { post: true, company: true }
  });
  console.log(JSON.stringify(bids, null, 2));
  await prisma.$disconnect();
}

check();
