import type { NextConfig } from "next";

const isMobile = process.env.BUILD_TARGET === "mobile";

const nextConfig: NextConfig = {
  output: isMobile ? "export" : undefined,
  images: {
    unoptimized: isMobile,
  },
  trailingSlash: isMobile,
};

export default nextConfig;

