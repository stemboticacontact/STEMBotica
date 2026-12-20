import { Suspense } from "react";
import { siteStyles } from "@/lib/siteStyles";
import type { Metadata } from "next";
import { catalogue } from "@/data/catalogue";
import { CoursesCatalogClient, CatalogueView } from "@/components/courses/CoursesCatalogClient";
import { Breadcrumb } from "@/components/ui/Breadcrumb";

export const metadata: Metadata = {
  title: "Courses Catalogue",
  description:
    "Explore project-based online courses in Robotics, IoT, Arduino, Python Coding, and AI. Watch course overviews and filter by topic, difficulty and hardware requirements.",
};

export default function CoursesPage() {
  return (
    <section className={`pt-6 pb-12 ${siteStyles.container}`}>
      <Breadcrumb items={[{ label: "Courses" }]} />
      <Suspense fallback={<CatalogueView courses={catalogue} query="" />}>
        <CoursesCatalogClient courses={catalogue} />
      </Suspense>
    </section>
  );
}
