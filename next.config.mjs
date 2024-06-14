/** @type {import('next').NextConfig} */

const nextConfig = {
  // Image configuration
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

  // Environment variables
  env: {
    API_ACCOUNT: process.env.API_ACCOUNT,
    SERVER_POS_INVENTORY: process.env.SERVER_POS_INVENTORY,
    URL_MONGO_DB_ATLAS: process.env.URL_MONGO_DB_ATLAS,
  },

  // Disable the X-Powered-By header to hide that Next.js is being used
  poweredByHeader: false,

  // Define HTTP security headers
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            // Prevent MIME-type sniffing
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            // Prevent clickjacking
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            // Enforce HTTPS
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload',
          },
          {
            // Enable XSS filtering
            key: 'X-XSS-Protection',
            value: '1; mode=block',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
