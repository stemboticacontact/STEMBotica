import { homeSection } from "./sectionStyles";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { coursesData } from "@/data/courses";
import { CourseCard } from "@/components/courses/CourseCard";

export function FeaturedCourses() {
  const featured = coursesData.filter((c) => c.featured);

  return (
    <section className={homeSection.spacing}>
      <div className={homeSection.container}>
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className={`${homeSection.eyebrow} text-[#C44D08]`}>
              Project-Based Curriculum
            </p>
            <h2 className={`mt-1 ${homeSection.heading} text-slate-900`}>
              Featured Courses
            </h2>
            <p className={`${homeSection.intro} max-w-2xl text-slate-600`}>
              Pick a course only or bundle it with a doorstep hardware kit. Course fees are indicative during this preview.
            </p>
          </div>
          <Link
            href="/courses"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#183D35] hover:text-[#C44D08]"
          >
            <span>Browse all courses</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className={`${homeSection.grid} sm:grid-cols-2 lg:grid-cols-3`}>
          {featured.map((course) => (
            <CourseCard key={course.id} course={course} hoverStyle="featured" />
          ))}
        </div>
      </div>
    </section>
  );
}
