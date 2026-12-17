import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // 75 is the default; 90 is used where fine detail matters (Art & Place image).
    qualities: [75, 90],
  },
};

export default nextConfig;
