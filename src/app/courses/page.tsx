import { CourseCard } from "@/components/courses/CourseCard";
import { Suspense } from "react";
import { siteStyles } from "@/lib/siteStyles";
import type { Metadata } from "next";
import { catalogue } from "@/data/catalogue";
import { CoursesCatalogClient } from "@/components/courses/CoursesCatalogClient";
import { Breadcrumb } from "@/components/ui/Breadcrumb";

export const metadata: Metadata = {
  title: "Courses Catalogue",
  description:
    "Explore project-based online courses in Robotics, IoT, Arduino, Python Coding, and AI. Filter by topic, difficulty, and project hardware requirements.",
};

export default function CoursesPage() {
  return (
    <section className={`${siteStyles.spacing} ${siteStyles.container}`}>
      <Breadcrumb items={[{ label: "Courses" }]} />
      <div className="mb-8 max-w-2xl">
        <h1 className={`${siteStyles.pageTitle} text-slate-900`}>STEM, Robotics &amp; Coding Courses</h1>
        <p className="mt-2 text-sm text-slate-600 sm:text-base">
          Filter by topic, difficulty, or hardware kit option. Start with a free introductory activity.
        </p>
      </div>

      <Suspense
        fallback={
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {catalogue.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        }
      >
        <CoursesCatalogClient courses={catalogue} />
      </Suspense>
    </section>
  );
}
