/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        hostname: "lh3.googleusercontent.com",
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        port: "",
        pathname: "/jeffersoncloud/image/upload/**",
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
