import { siteStyles } from "@/lib/siteStyles";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { coursesData, getCourseBySlug } from "@/data/courses";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { CourseDetailClient } from "@/components/courses/CourseDetailClient";
import { CourseJsonLd } from "@/components/courses/CourseJsonLd";

export async function generateStaticParams() {
  return coursesData.map((course) => ({ slug: course.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const course = getCourseBySlug(slug);
  if (!course) {
    return { title: "Course Not Found" };
  }
  return {
    title: course.title,
    description: course.shortDescription,
    openGraph: {
      title: `${course.title} | STEMBotica Learn`,
      description: course.shortDescription,
      url: `https://learn.stembotica.co.in/courses/${course.slug}`,
    },
  };
}

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = getCourseBySlug(slug);
  if (!course) {
    notFound();
  }

  const relatedCourses = coursesData
    .filter((c) => c.slug !== course.slug)
    .slice(0, 3);

  return (
    <>
      <CourseJsonLd course={course} />
      <div className={`${siteStyles.container} pt-6`}>
        <Breadcrumb
          items={[
            { label: "Courses", href: "/courses" },
            { label: course.title },
          ]}
        />
      </div>
      <CourseDetailClient course={course} relatedCourses={relatedCourses} />
    </>
  );
}
