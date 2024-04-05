/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        hostname: "lh3.googleusercontent.com",
      },
    ],
  },
  env: {
    API_ACCOUNT: process.env.API_ACCOUNT,
    API_SYSTEM_POS: process.env.API_SYSTEM_POS,
    URL_MONGO_DB_ATLAS: process.env.URL_MONGO_DB_ATLAS,
  },
};

export default nextConfig;
