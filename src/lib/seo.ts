import type { PublicCourse } from "@/data/catalogue";
import { siteConfig } from "@/data/site";

export function buildCourseJsonLd(course: PublicCourse) {
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name: course.title,
    description: course.shortDescription,
    provider: {
      "@type": "EducationalOrganization",
      name: siteConfig.brandName,
      url: siteConfig.subdomainUrl,
      sameAs: siteConfig.mainSiteUrl,
    },
    educationalLevel: course.level,
    inLanguage: "en",
  };
}
