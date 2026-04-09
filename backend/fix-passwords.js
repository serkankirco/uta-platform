const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcrypt');
const prisma = new PrismaClient();

async function fix() {
  const users = await prisma.company.findMany();
  console.log(`Found ${users.length} companies to check.`);

  for (const user of users) {
    // Basic check: bcrypt hashes usually start with $2b$ or $2a$ and are 60 chars long
    if (!user.password.startsWith('$2b$') && !user.password.startsWith('$2a$')) {
      console.log(`Hashing password for: ${user.email}`);
      const hashed = await bcrypt.hash(user.password, 10);
      await prisma.company.update({
        where: { id: user.id },
        data: { password: hashed }
      });
    } else {
        console.log(`Password for ${user.email} is already hashed. Skipping.`);
    }
  }
  console.log('Finished fixing passwords.');
  await prisma.$disconnect();
}

fix().catch(err => {
    console.error(err);
    process.exit(1);
});
