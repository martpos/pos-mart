/** @type {import('next').NextConfig} */
import nextMDX from '@next/mdx';
import withBundleAnalyzer from '@next/bundle-analyzer';

const withAnalyzer = withBundleAnalyzer({
  enabled: process.env.ANALYZE === 'true',
});

const withMDX = nextMDX({
  extension: /\.mdx?$/,
});

const nextConfig = {
  pageExtensions: ['js', 'jsx', 'mdx', 'ts', 'tsx'],
  experimental: {
    optimizePackageImports: ['lucide-react', 'zustand', 'framer-motion'],
  },
  transpilePackages: ['lucide-react'],
  typescript: {
    ignoreBuildErrors: false,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'lh3.googleusercontent.com',
      },
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
        port: '',
        pathname: '/jeffersoncloud/image/upload/**',
      },
    ],
  },
  env: {
    SERVER_POS_INVENTORY: process.env.SERVER_POS_INVENTORY,
    SERVER_POS_CASH_REGISTER: process.env.SERVER_POS_CASH_REGISTER,
    DEVELOMENT: process.env.DEVELOMENT,
    MART_SECRET_KEY: process.env.MART_SECRET_KEY,
  },
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload',
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block',
          },
        ],
      },
    ];
  },
};

export default withAnalyzer(withMDX(nextConfig));
