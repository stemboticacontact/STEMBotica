import type { CourseItem } from "@/data/courses";
import { buildCourseJsonLd } from "@/lib/seo";

export function CourseJsonLd({ course }: { course: CourseItem }) {
  const jsonLd = buildCourseJsonLd(course);
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
