import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",
  images: {
    // Keeps local & static assets fast across Vercel/Netlify subdomain deploys.
    // Set unoptimized: false if using Vercel/Netlify image optimization in production.
    unoptimized: true,
  },
};

export default nextConfig;
