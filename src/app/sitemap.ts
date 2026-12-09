import type { MetadataRoute } from "next";
import { coursesData } from "@/data/courses";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://learn.stembotica.co.in";

  const staticRoutes = [
    "",
    "/courses",
    "/kits",
    "/for-schools",
    "/about",
    "/contact",
    "/legal/terms",
    "/legal/privacy",
    "/legal/refund",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  const courseRoutes = coursesData.map((course) => ({
    url: `${baseUrl}/courses/${course.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  return [...staticRoutes, ...courseRoutes];
}

export const dynamic = "force-static";
