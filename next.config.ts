import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  transpilePackages: ['geist', 'lucide-react'],
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
      },
      {
        protocol: 'http',
        hostname: 'res.cloudinary.com',
      },
    ],
  },
  env: {
    API_POS_INVENTORY: process.env.API_POS_INVENTORY,
    API_POS_CASH_REGISTER: process.env.API_POS_CASH_REGISTER,
    GATEWAY_KEY: process.env.GATEWAY_KEY,
  },
};

export default nextConfig;
