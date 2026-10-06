import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Modern formats are served automatically to browsers that support them.
    formats: ["image/avif", "image/webp"],
    qualities: [70, 75, 85],
  },
  poweredByHeader: false,
};

export default nextConfig;
