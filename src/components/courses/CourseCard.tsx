"use client";

import { siteStyles } from "@/lib/siteStyles";
import Image from "next/image";
import Link from "next/link";
import { Clock, FolderKanban, PackageCheck } from "lucide-react";
import { recommended, type PublicCourse } from "@/data/catalogue";
import { release } from "@/data/release";
import { formatINR } from "@/lib/format";
import { Badge } from "@/components/ui/Badge";
import { useApp } from "@/context/AppContext";

export function CourseCard({ course, spotlight = false }: { course: PublicCourse; spotlight?: boolean }) {
  const { t } = useApp();

  return (
    <article
      className={`${siteStyles.card} group flex flex-col ${spotlight ? "lg:grid lg:grid-cols-2 lg:items-center" : ""} overflow-hidden shadow-xs transition-all duration-150 motion-safe:hover:-translate-y-0.5 hover:border-[#A8C6B0] hover:shadow-md`}
    >
      <Link
        href={`/courses/${course.slug}`}
        className="relative block aspect-[16/10] overflow-hidden bg-[#EAF0E9]"
        aria-label={course.title}
      >
        <Image
          src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/${course.slug}-v2.webp`}
          alt={`Illustrative project: ${course.thumbnailLabel}`}
          width={800}
          height={500}
          className="h-full w-full object-cover transition duration-300 motion-safe:group-hover:scale-105"
        />
        <div className="absolute inset-x-0 top-0 flex justify-between gap-2 p-3">
          <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#183D35]">
            {course.category}
          </span>
          {course.hasKit && (
            <span className="flex items-center gap-1 rounded-full bg-[#183D35] px-3 py-1 text-xs font-semibold text-white">
              <PackageCheck className="h-3.5 w-3.5" />
              Kit guide
            </span>
          )}
        </div>
      </Link>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <Badge variant="primary">{course.level}</Badge>
        </div>

        <h3 className="mt-3 font-heading text-base font-bold leading-snug text-slate-900 group-hover:text-[#183D35] sm:text-lg">
          <Link href={`/courses/${course.slug}`}>{course.title}</Link>
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-slate-600">{course.shortDescription}</p>

        {/* Meta row */}
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-slate-100 pt-3 text-xs text-slate-600">
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-[#183D35]" aria-hidden="true" />
            {course.duration.split(" (")[0]}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <FolderKanban className="h-3.5 w-3.5 text-[#C44D08]" aria-hidden="true" />
            {course.projectCount} activity
          </span>
        </div>

        <p className="mt-2 text-xs text-slate-600">
          {course.hardwareRequirement}
          {course.hardware === "required" ? " for physical project" : ""}
        </p>
        {spotlight && (
          <p className="mt-2 text-sm">
            {course.deviceRequirements}. {course.prerequisites}.
          </p>
        )}
        {release.certificates && course.certificateEligible && <p>Certificate eligible</p>}
        {release.pricing && course.publishedPrice != null && (
          <p>
            {formatINR(course.publishedPrice)}
            {recommended(course).map(
              (k) =>
                k.publishedPrice != null && (
                  <small className="block" key={k.id}>
                    Optional kit · {formatINR(k.publishedPrice)}
                  </small>
                ),
            )}
          </p>
        )}
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-4">
          {course.freeLessonAvailable && (
            <Link
              className="py-2 text-sm font-semibold text-brand-green underline"
              href={`/courses/${course.slug}/#free-lesson`}
            >
              {spotlight ? "Try Free Lesson" : "Free lesson"}
            </Link>
          )}
          <Link
            href={`/courses/${course.slug}`}
            className="inline-flex min-h-10 items-center justify-center rounded-xl bg-[#B84B0B] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#C44D08] sm:text-sm"
          >
            {t.common.viewCourse}
          </Link>
        </div>
      </div>
    </article>
  );
}
