/** @type {import('next').NextConfig} */

const nextConfig = {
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
    API_ACCOUNT: process.env.API_ACCOUNT,
    SERVER_POS_INVENTORY: process.env.SERVER_POS_INVENTORY,
    SERVER_POS_CASH_REGISTER: process.env.SERVER_POS_CASH_REGISTER,
    URL_MONGO_DB_ATLAS: process.env.URL_MONGO_DB_ATLAS,
    APP_KEY: process.env.APP_KEY,
    MART_CLIENT_ID: process.env.MART_CLIENT_ID,
    MART_STATE_PUBLIC: process.env.MART_STATE_PUBLIC,
    MART_STATE_PRIVATE: process.env.MART_STATE_PRIVATE,
    MART_SECRET_KEY: process.env.MART_SECRET_KEY,
    MART_STATE_SECRET_KEY: process.env.MART_STATE_SECRET_KEY,
    MART_EXPIRE_SECRET_KEY: process.env.MART_EXPIRE_SECRET_KEY,
    MART_SERVER_AUTH: process.env.MART_SERVER_AUTH,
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

export default nextConfig;
