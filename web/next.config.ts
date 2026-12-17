import type { NextConfig } from "next";

/**
 * Exported as static HTML, CSS and JS into `out/` (studio/brief.md: static, host later).
 * Static export has no Next.js server, so images are served as they are.
 */
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
