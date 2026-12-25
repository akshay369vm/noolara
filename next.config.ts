import type { NextConfig } from "next";
import { basePath } from "./src/config/site";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true, // GitHub Pages needs /products/index.html next to /products/<slug>/
  images: { unoptimized: true },
};

export default nextConfig;
