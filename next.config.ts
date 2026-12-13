import type { NextConfig } from "next";

// Static export for GitHub Pages. Served under the repo name (e.g. alzo91.github.io/my-profile/),
// so CI sets NEXT_PUBLIC_BASE_PATH from it; empty locally. See src/utils/base-path.ts.
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/+$/, "");

const nextConfig: NextConfig = {
  output: "export",
  ...(basePath ? { basePath } : {}),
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
