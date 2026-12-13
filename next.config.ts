import type { NextConfig } from "next";

// Static export for GitHub Pages (alzo91.github.io, served at the root → no basePath).
// See docs/sdd/03-architecture.md §2.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  experimental: { globalNotFound: true },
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
