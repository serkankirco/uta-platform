const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log('Sistem yapılandırma ayarları yükleniyor...');

  const configs = [
    { key: 'PLATFORM_NAME', value: 'U.T.A | Ulusal Tedarik Ağı' },
    { key: 'SYSTEM_EMAIL', value: 'info@uta.gov.tr' },
    { key: 'SERVICE_FEE', value: '2.5' },
    { key: 'MAX_UPLOAD_SIZE', value: '10' },
    { key: 'MAINTENANCE_MODE', value: 'false' },
    { key: 'REGISTRATION_OPEN', value: 'true' },
    { key: 'FOOTER_TEXT', value: '© 2026 UTA Platformu. Tüm hakları saklıdır.' },
    { key: 'SEO_TITLE', value: 'UTA | Ulusal Tedarik Ağı - Türkiye\'nin B2B Platformu' },
    { key: 'SEO_DESCRIPTION', value: 'Türkiye\'nin en kapsamlı B2B tedarik ağı platformu. Ticaretinizi güvenle büyütün.' },
    { key: 'SEO_KEYWORDS', value: 'tedarik, b2b, ticaret, sanayi, üretim, pazaryeri' }
  ];

  for (const config of configs) {
    await prisma.systemConfig.upsert({
      where: { key: config.key },
      update: {},
      create: config,
    });
  }

  console.log('✅ Sistem yapılandırma ayarları başarıyla yüklendi!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
