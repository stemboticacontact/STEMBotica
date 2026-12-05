import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Keeps local & static assets fast across Vercel/Netlify subdomain deploys.
    // Set unoptimized: false if using Vercel/Netlify image optimization in production.
    unoptimized: true,
  },
};

export default nextConfig;
