const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
async function main() {
  try {
    const plans = await prisma.membershipPlan.findMany();
    console.log('---START---');
    console.log('PLANS_COUNT:' + plans.length);
    console.log('---END---');
  } catch(e) {
    console.log('---START---');
    console.log('ERROR:' + e.message);
    console.log('---END---');
  } finally {
    await prisma.$disconnect();
  }
}
main();
