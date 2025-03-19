
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },
  webpack: (config) => {
    return config;
  },
  async headers() {
    return [];
  },
  server: {
    host: '0.0.0.0',
  },
};

module.exports = nextConfig;
