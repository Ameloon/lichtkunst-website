import type { NextConfig } from "next";

// Statischer Export für Cloudflare Pages. Bildgrössen erzeugt scripts/bilder.mjs
// vor jedem Build; die Breiten hier und dort müssen übereinstimmen.
const nextConfig: NextConfig = {
  output: "export",
  images: {
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    deviceSizes: [640, 1080, 1920],
    imageSizes: [160, 320],
  },
};

export default nextConfig;
