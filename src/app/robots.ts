import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/cart", "/checkout", "/dashboard"],
      },
    ],
    sitemap: "https://learn.stembotica.co.in/sitemap.xml",
  };
}

export const dynamic = "force-static";
