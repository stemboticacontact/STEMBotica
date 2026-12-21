import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  // Resolve the sandbox gate at build time even when Pages omits the release mode.
  env: { NEXT_PUBLIC_RELEASE_MODE: process.env.NEXT_PUBLIC_RELEASE_MODE || "prelaunch" },
  trailingSlash: true,
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",
  images: {
    // Keeps local & static assets fast across Vercel/Netlify subdomain deploys.
    // Set unoptimized: false if using Vercel/Netlify image optimization in production.
    unoptimized: true,
  },
};

export default nextConfig;
