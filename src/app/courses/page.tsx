import type { Metadata } from "next";
import { coursesData } from "@/data/courses";
import { CoursesCatalogClient } from "@/components/courses/CoursesCatalogClient";
import { Breadcrumb } from "@/components/ui/Breadcrumb";

export const metadata: Metadata = {
  title: "Courses Catalogue",
  description:
    "Explore project-based online courses in Robotics, IoT, Arduino, Python Coding, and AI for Class 4–12 students. Filter by level, class range, and Course + Kit bundles.",
};

export default async function CoursesPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const params = await searchParams;
  const initialQuery = params.q ?? "";

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumb items={[{ label: "Courses" }]} />
      <div className="mb-8 max-w-2xl">
        <h1 className="font-heading text-3xl font-bold text-slate-900 sm:text-4xl">
          STEM, Robotics &amp; Coding Courses
        </h1>
        <p className="mt-2 text-sm text-slate-600 sm:text-base">
          Filter by topic, class range, or hardware kit option. All prices and ratings shown are
          sample placeholder data.
        </p>
      </div>

      <CoursesCatalogClient courses={coursesData} initialQuery={initialQuery} />
    </section>
  );
}
