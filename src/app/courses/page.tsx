import { siteStyles } from "@/lib/siteStyles";
import type { Metadata } from "next";
import { coursesData } from "@/data/courses";
import { CoursesCatalogClient } from "@/components/courses/CoursesCatalogClient";
import { Breadcrumb } from "@/components/ui/Breadcrumb";

export const metadata: Metadata = {
  title: "Courses Catalogue",
  description:
    "Explore project-based online courses in Robotics, IoT, Arduino, Python Coding, and AI. Filter by topic, difficulty, and Course + Kit bundles.",
};

export default function CoursesPage() {
  return (
    <section className={`${siteStyles.spacing} ${siteStyles.container}`}>
      <Breadcrumb items={[{ label: "Courses" }]} />
      <div className="mb-8 max-w-2xl">
        <h1 className={`${siteStyles.pageTitle} text-slate-900`}>
          STEM, Robotics &amp; Coding Courses
        </h1>
        <p className="mt-2 text-sm text-slate-600 sm:text-base">
          Filter by topic, difficulty, or hardware kit option. Course fees are indicative during this preview.
        </p>
      </div>

      <CoursesCatalogClient courses={coursesData} />
    </section>
  );
}
