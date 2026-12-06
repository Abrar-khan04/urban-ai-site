import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // three.js ships ESM; transpiling keeps tree-shaking predictable across versions.
  transpilePackages: ["three"],
};

export default nextConfig;
