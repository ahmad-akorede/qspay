import type { NextConfig } from "next";

/**
 * Deployment Note:
 * - Default configuration is optimised for Vercel and Node.js hosting environments.
 * - For conventional cPanel shared hosting without Node.js support, uncomment:
 *     output: "export",
 *     trailingSlash: true,
 *     images: { unoptimized: true },
 */
const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
