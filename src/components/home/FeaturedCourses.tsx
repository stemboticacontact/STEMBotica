import { homeSection } from "./sectionStyles";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { catalogue } from "@/data/catalogue";
import { selectFeatured, columns } from "@/data/release";
import { CatalogueCard } from "@/components/courses/CatalogueCard";

export function FeaturedCourses() {
  const featured = selectFeatured(catalogue);
  if (!featured.length) return null;

  return (
    <section id="featured" className={homeSection.spacing}>
      <div className={homeSection.container}>
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className={`${homeSection.eyebrow} text-[#B84B0B]`}>Project-Based Curriculum</p>
            <h2 className={`mt-1 ${homeSection.heading} text-slate-900`}>Featured Courses</h2>
            <p className={`${homeSection.intro} max-w-2xl text-slate-600`}>
              Choose a project that interests you and try a free introductory lesson. No kit needed to start.
            </p>
          </div>
          <Link
            href="/courses"
            className="hidden sm:inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#183D35] hover:text-[#B84B0B]"
          >
            <span>Browse all courses</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className={`${homeSection.grid} featured-grid ${columns(featured.length)}`}>
          {featured.map((course) => (
            <CatalogueCard catalogueQuery="" horizontal={featured.length === 1} key={course.id} course={course} />
          ))}
        </div>
        <Link
          className="mt-5 flex min-h-11 items-center justify-center gap-2 text-sm font-semibold text-brand-primary sm:hidden"
          href="/courses"
        >
          Browse all courses <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  );
}
