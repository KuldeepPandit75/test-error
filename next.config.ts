import type { NextConfig } from "next";

// [ERR-BLD-03] Build / Configuration Error (Medium-Hard): Invalid Next.js config types and deprecated/unknown options
const nextConfig = {
  reactStrictMode: "yes",
  images: {
    unoptimized: "true",
    domains: "example.com",
  },
  experimental: {
    appDir: true,
  },
  invalidNextOption: true,
} as unknown as NextConfig;

export default nextConfig;
