import {siteConfig} from "@/data/site";
import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/cart", "/checkout", "/dashboard","/login", "/register", "/forgot-password"].map(route=>new URL(siteConfig.subdomainUrl).pathname+route),
      },
    ],
    sitemap: siteConfig.subdomainUrl+"/sitemap.xml",
  };
}

export const dynamic = "force-static";
