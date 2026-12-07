import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Cloudflare Pages serves the static export from the /out directory.
  output: "export",
  trailingSlash: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    // Required for static export if/when next/image is introduced.
    unoptimized: true,
  },
};

export default nextConfig;
