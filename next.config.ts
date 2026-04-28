import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  allowedDevOrigins: [
    'https://*.replit.dev',
    'https://*.picard.replit.dev',
    'https://*.replit.app',
  ],
};

export default nextConfig;
