const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function init() {
  console.log('--- Starting Manual Database Initialization ---');
  
  const queries = [
    `CREATE TABLE IF NOT EXISTS "Company" (
      "id" TEXT NOT NULL PRIMARY KEY,
      "email" TEXT NOT NULL,
      "password" TEXT NOT NULL,
      "taxNumber" TEXT,
      "name" TEXT NOT NULL,
      "logoUrl" TEXT,
      "sector" TEXT,
      "status" TEXT NOT NULL DEFAULT 'PENDING_APPROVAL',
      "rating" REAL NOT NULL DEFAULT 0,
      "membershipType" TEXT,
      "membershipExpiresAt" DATETIME,
      "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
    )`,
    `CREATE UNIQUE INDEX IF NOT EXISTS "Company_email_key" ON "Company"("email")`,
    `CREATE UNIQUE INDEX IF NOT EXISTS "Company_taxNumber_key" ON "Company"("taxNumber")`,
    
    `CREATE TABLE IF NOT EXISTS "Post" (
      "id" TEXT NOT NULL PRIMARY KEY,
      "title" TEXT NOT NULL,
      "type" TEXT NOT NULL,
      "content" TEXT NOT NULL,
      "mediaUrl" TEXT,
      "category" TEXT NOT NULL,
      "budgetRange" TEXT,
      "companyId" TEXT NOT NULL,
      "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
      CONSTRAINT "Post_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "Company" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
    )`,
    
    `CREATE TABLE IF NOT EXISTS "Bid" (
      "id" TEXT NOT NULL PRIMARY KEY,
      "amount" REAL NOT NULL,
      "currency" TEXT NOT NULL DEFAULT 'TRY',
      "note" TEXT,
      "status" TEXT NOT NULL DEFAULT 'PENDING',
      "postId" TEXT NOT NULL,
      "companyId" TEXT NOT NULL,
      "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
      "counterAmount" REAL,
      "counterNote" TEXT,
      "deliveryTime" TEXT,
      "paymentTerms" TEXT,
      "unit" TEXT,
      CONSTRAINT "Bid_postId_fkey" FOREIGN KEY ("postId") REFERENCES "Post" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
      CONSTRAINT "Bid_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "Company" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
    )`
  ];

  for (const query of queries) {
    try {
      console.log(`Executing: ${query.substring(0, 50)}...`);
      await prisma.$executeRawUnsafe(query);
    } catch (e) {
      console.error('Query failed (might already exist):', e.message);
    }
  }

  console.log('--- Database Initialization Completed ---');
}

init()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
