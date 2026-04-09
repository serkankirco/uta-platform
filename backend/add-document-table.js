const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log('--- Adding Document Table Manually ---');
  
  const query = `
    CREATE TABLE IF NOT EXISTS "Document" (
      "id" TEXT NOT NULL PRIMARY KEY,
      "title" TEXT NOT NULL,
      "type" TEXT NOT NULL,
      "fileUrl" TEXT NOT NULL,
      "status" TEXT NOT NULL DEFAULT 'PENDING',
      "companyId" TEXT NOT NULL,
      "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
      CONSTRAINT "Document_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "Company" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
    )
  `;

  try {
    await prisma.$executeRawUnsafe(query);
    console.log('✅ Document tablosu başarıyla oluşturuldu!');
  } catch (e) {
    console.error('Hata:', e.message);
  }

  console.log('--- Process Completed ---');
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
