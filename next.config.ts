import type { NextConfig } from "next";

const studentPreview =
  process.env.NODE_ENV === "development" && process.env.npm_lifecycle_event === "preview:student";

const nextConfig: NextConfig = {
  ...(studentPreview ? { devIndicators: false as const } : {}),
  output: "export",
  // Resolve the sandbox gate at build time even when Pages omits the release mode.
  env: {
    NEXT_PUBLIC_STUDENT_PREVIEW: String(studentPreview),
    NEXT_PUBLIC_RELEASE_MODE: studentPreview
      ? "testing"
      : process.env.NEXT_PUBLIC_RELEASE_MODE || "prelaunch",
  },
  trailingSlash: true,
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",
  images: {
    // Keeps local & static assets fast across Vercel/Netlify subdomain deploys.
    // Set unoptimized: false if using Vercel/Netlify image optimization in production.
    unoptimized: true,
  },
};

export default nextConfig;
