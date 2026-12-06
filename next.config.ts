import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  typescript: { tsconfigPath: "tsconfig.next.json" },
  // Portraits are optimized WebP files; originals remain available for download.
  // Serve them directly so the site also works without Cloudflare image bindings.
  images: { unoptimized: true },
};

export default nextConfig;
