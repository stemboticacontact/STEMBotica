import type { PublicCourse } from "@/data/catalogue";
import { buildCourseJsonLd } from "@/lib/seo";

export function CourseJsonLd({ course }: { course: PublicCourse }) {
  const jsonLd = buildCourseJsonLd(course);
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
