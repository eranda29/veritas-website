import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",   // generates a static /out folder for shared hosting
  trailingSlash: true,
  images: {
    unoptimized: true, // required for static export (no Node.js image server)
  },
};

export default nextConfig;
