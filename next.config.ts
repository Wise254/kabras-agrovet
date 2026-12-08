import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: false, // Changed to false to fix Cloudflare Edge error
  partialPrefetching: true,
  typescript: {
    ignoreBuildErrors: true,
  },
  serverExternalPackages: ['@prisma/client', 'prisma'],
};

export default nextConfig;

import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";
initOpenNextCloudflareForDev();