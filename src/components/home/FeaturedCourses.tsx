import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { coursesData } from "@/data/courses";
import { CourseCard } from "@/components/courses/CourseCard";

export function FeaturedCourses() {
  const featured = coursesData.filter((c) => c.featured);

  return (
    <section className="py-12 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#C44D08]">
              Project-Based Curriculum
            </p>
            <h2 className="mt-1 font-heading text-2xl font-bold text-slate-900 sm:text-3xl">
              Featured Courses for Class 4–12
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
              Pick a course only or bundle it with a doorstep hardware kit. Course fees are indicative during this preview. Project images are AI-generated illustrations.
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

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </div>
    </section>
  );
}
