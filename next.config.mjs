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
    API_SYSTEM_POS: process.env.API_SYSTEM_POS,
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
            // Content Security Policy (CSP)
            key: 'Content-Security-Policy',
            value:
              "default-src 'self'; script-src 'self'; object-src 'none'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; media-src 'self'; frame-src 'self'; font-src 'self';",
          },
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

  // Enable React Strict Mode to help identify potential problems
  reactStrictMode: true,
};

export default nextConfig;
