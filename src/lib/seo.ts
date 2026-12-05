import type { CourseItem } from "@/data/courses";
import { siteConfig } from "@/data/site";

export function buildCourseJsonLd(course: CourseItem) {
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name: course.title,
    description: course.fullSummary,
    provider: {
      "@type": "EducationalOrganization",
      name: siteConfig.brandName,
      url: siteConfig.subdomainUrl,
      sameAs: siteConfig.mainSiteUrl,
    },
    educationalLevel: course.level,
    inLanguage: ["en", "hi"],
    offers: [
      {
        "@type": "Offer",
        name: "Course Only",
        priceCurrency: "INR",
        price: course.priceCourseOnly,
        availability: "https://schema.org/InStock",
      },
      ...(course.priceCoursePlusKit !== null
        ? [
            {
              "@type": "Offer",
              name: "Course + Hardware Kit",
              priceCurrency: "INR",
              price: course.priceCoursePlusKit,
              availability: "https://schema.org/InStock",
            },
          ]
        : []),
    ],
  };
}
