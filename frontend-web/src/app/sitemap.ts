import { MetadataRoute } from 'next';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://uta.gov.tr';

  // Ana sayfalar
  const routes = ['', '/feed', '/companies', '/membership', '/support'].map(
    (route) => ({
      url: `${baseUrl}${route}`,
      lastModified: new Date(),
      changeFrequency: 'daily' as const,
      priority: route === '' ? 1 : 0.8,
    })
  );

  // İleride buraya API üzerinden firma ve ilan listesi eklenebilir
  /*
  const companiesRes = await fetch('http://localhost:3000/companies');
  const companies = await companiesRes.json();
  const companyRoutes = companies.map((c: any) => ({
    url: `${baseUrl}/companies/${c.id}`,
    lastModified: new Date(c.updatedAt),
    priority: 0.6,
  }));
  */

  return [...routes];
}
