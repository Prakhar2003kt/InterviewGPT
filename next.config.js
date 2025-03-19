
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
  experimental: {
    serverMinification: false,
  },
  hostname: '0.0.0.0',
  port: 3000
};

module.exports = nextConfig;
