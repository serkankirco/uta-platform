import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'i.pravatar.cc',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'www.gedik.com.tr',
        port: '',
        pathname: '/**',
      },
    ],
  },
  allowedDevOrigins: ['uta.lvh.me'],
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: process.env.NODE_ENV === 'development' 
          ? 'http://localhost:3000/:path*' 
          : '/api/:path*', // On Vercel, we can rely on absolute URLs or other rewrite rules
      },
    ];
  },
};

export default nextConfig;
