/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: ['localhost', 'dnc-hotel-api-production.up.railway.app'],
  },
};

module.exports = nextConfig;
