import { siteConfig } from "@/data/site";
import { siteStyles } from "@/lib/siteStyles";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { catalogue } from "@/data/catalogue";
import { CourseBreadcrumb } from "@/components/courses/CourseBreadcrumb";
import { Introduction } from "@/components/courses/Introduction";
import { CourseJsonLd } from "@/components/courses/CourseJsonLd";

export async function generateStaticParams() {
  return catalogue.map((course) => ({ slug: course.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const course = catalogue.find(c=>c.slug===slug);
  if (!course) {
    return { title: "Course Not Found" };
  }
  return {
    title: course.title,
    description: `Watch the course overview for ${course.title}. ${course.shortDescription}`,
    openGraph: {
      title: `${course.title} | STEMBotica Learn`,
      description: `Watch the course overview for ${course.title}. ${course.shortDescription}`,
      url: `${siteConfig.subdomainUrl}/courses/${course.slug}/`,
    },
  };
}

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = catalogue.find(c=>c.slug===slug);
  if (!course) {
    notFound();
  }


  return (
    <>
      <CourseJsonLd course={course} />
      <div className={`${siteStyles.container} pt-6`}>
        <CourseBreadcrumb title={course.title} />
      </div>
      <Introduction course={course} />
    </>
  );
}
