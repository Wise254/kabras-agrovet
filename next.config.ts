import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Cloudflare Workers + OpenNext: disable cache components to avoid
  // the "promise resolution" crash on the edge runtime.
  cacheComponents: false,

  // Tailwind v4 works through PostCSS; do NOT add a `tailwindcss` loader here.
  // Turbopack auto-discovers postcss.config.mjs.

  // Prisma must not be bundled on the edge — keep it external for the Node
  // side of the OpenNext worker.
  serverExternalPackages: ["@prisma/client", "@prisma/adapter-pg", "pg"],

  images: {
    remotePatterns: [
      { protocol: "https", hostname: "res.cloudinary.com" },
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
};

export default nextConfig;