import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import MaintenanceGuard from "@/components/MaintenanceGuard";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

async function getSEOConfig() {
  try {
    // Server-side fetch from the backend
    const res = await fetch('http://localhost:3000/settings/config', { 
      next: { revalidate: 3600 } // Cache for 1 hour
    });
    const data = await res.json();
    
    const config: any = {};
    if (Array.isArray(data)) {
      data.forEach((c: any) => config[c.key] = c.value);
    }
    return config;
  } catch (err) {
    console.error('Metadata fetch failed:', err);
    return {};
  }
}

export async function generateMetadata(): Promise<Metadata> {
  const config = await getSEOConfig();
  
  return {
    title: config.SEO_TITLE || "UTA - Ulusal Tedarik Ağı",
    description: config.SEO_DESCRIPTION || "Türkiye'nin B2B Tedarik Platformu",
    keywords: config.SEO_KEYWORDS || "tedarik, b2b, ticaret, sanayi",
    viewport: "width=device-width, initial-scale=1",
    robots: "index, follow",
    openGraph: {
      title: config.SEO_TITLE,
      description: config.SEO_DESCRIPTION,
      type: 'website',
      locale: 'tr_TR',
      url: 'https://uta.gov.tr', // Örnek URL
      siteName: 'UTA Platformu',
    }
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="tr"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body suppressHydrationWarning className="min-h-full flex flex-col">
        <MaintenanceGuard>
          {children}
        </MaintenanceGuard>
      </body>
    </html>
  );
}
