import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    // @ts-expect-error - allowedDevOrigins is valid but missing from types in this version
    allowedDevOrigins: ["localhost:3000", "192.168.29.103:3000"],
  },
};

export default nextConfig;
