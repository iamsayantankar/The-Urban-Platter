import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Images are stored locally in /public/images — no remote patterns needed.
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
