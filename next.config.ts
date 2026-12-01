import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    // 75 stays the implicit default for every <Image> without a `quality` prop;
    // the announcements pages opt into 90.
    qualities: [75, 90],
  },
};

export default nextConfig;
