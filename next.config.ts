import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  // Writes gallery/index.html, which GitHub Pages serves without guessing the extension.
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
