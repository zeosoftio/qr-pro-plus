import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Vercel için optimizasyonlar
  output: "standalone",
  // Image optimization
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // Compression
  compress: true,
};

export default nextConfig;
