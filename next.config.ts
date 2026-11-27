import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Next.js 16 Standard Config */
  images: {
    unoptimized: true,
  },
  experimental: {
    cpus: 1,
  },
};

export default nextConfig;
