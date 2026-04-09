const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log('--- Creating Follow Table ---');
  
  try {
    await prisma.$executeRawUnsafe(`
      CREATE TABLE IF NOT EXISTS "Follow" (
        "id" TEXT NOT NULL PRIMARY KEY,
        "followerId" TEXT NOT NULL,
        "followingId" TEXT NOT NULL,
        "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
        CONSTRAINT "Follow_followerId_fkey" FOREIGN KEY ("followerId") REFERENCES "Company" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
        CONSTRAINT "Follow_followingId_fkey" FOREIGN KEY ("followingId") REFERENCES "Company" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
      )
    `);
    
    await prisma.$executeRawUnsafe(`
      CREATE UNIQUE INDEX IF NOT EXISTS "Follow_followerId_followingId_key" ON "Follow"("followerId", "followingId")
    `);
    
    console.log('Follow table and unique index created successfully.');
  } catch (e) {
    console.error('Failed to create Follow table:', e.message);
  } finally {
    await prisma.$disconnect();
  }
}

main();
