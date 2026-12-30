import { siteConfig } from "@/data/site";
import type { MetadataRoute } from "next";
import { catalogue, guides } from "@/data/catalogue";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.subdomainUrl;

  const staticRoutes = [
    "",
    "/courses",
    "/kits",
    "/for-schools",
    "/about",
    "/contact",
    "/verify-certificate",
    "/legal/terms",
    "/legal/privacy",
    "/legal/refund",
  ].map((route) => ({
    url: `${baseUrl}${route}/`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  const courseRoutes = catalogue.map((course) => ({
    url: `${baseUrl}/courses/${course.slug}/`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  return [
    ...staticRoutes,
    ...courseRoutes,
    ...guides.flatMap((k) => [
      { url: `${baseUrl}/kits/${k.slug}/` },
      { url: `${baseUrl}/kits/${k.slug}/guide/` },
    ]),
  ];
}

export const dynamic = "force-static";
