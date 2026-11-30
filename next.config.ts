import type { NextConfig } from "next";

if (process.env.NODE_ENV === "production" && !process.env.NEXT_PUBLIC_SITE_URL && !process.env.VERCEL_PROJECT_PRODUCTION_URL) {
  console.warn(
    "\n⚠  NEXT_PUBLIC_SITE_URL is not set: canonical URLs, the sitemap and Open Graph tags will point to http://localhost:3000.\n" +
      "   Set it to your real domain (see .env.example) before deploying.\n",
  );
}

const nextConfig: NextConfig = {
  // Pre-render every page to static HTML (out/): fast, crawlable, deployable to any static host.
  output: "export",
  // Images are pre-optimised by scripts/prepare-images.mjs (responsive WebP), so no runtime optimiser is needed.
  images: { unoptimized: true },
  poweredByHeader: false,
  reactStrictMode: true,
};

export default nextConfig;
