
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
  }
};

module.exports = nextConfig;
