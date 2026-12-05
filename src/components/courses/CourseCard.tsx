"use client";

import Link from "next/link";
import { Clock, Cpu, FolderKanban, PackageCheck, Star } from "lucide-react";
import type { CourseItem } from "@/data/courses";
import { formatINR } from "@/lib/format";
import { Badge } from "@/components/ui/Badge";
import { useApp } from "@/context/AppContext";

export function CourseCard({ course }: { course: CourseItem }) {
  const { language, t } = useApp();

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-all duration-150 hover:-translate-y-0.5 hover:border-[#38B6E8] hover:shadow-md">
      {/* Thumbnail Placeholder Graphic */}
      <Link
        href={`/courses/${course.slug}`}
        className={`relative flex h-44 flex-col justify-between bg-gradient-to-br ${course.thumbnailBg} p-4 text-white`}
      >
        <div className="flex items-start justify-between gap-2">
          <span className="rounded-lg bg-white/20 px-2.5 py-1 text-xs font-semibold backdrop-blur-xs">
            {course.category}
          </span>
          {course.hasKit && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#167F2E] px-2.5 py-1 text-[11px] font-semibold text-white shadow-xs">
              <PackageCheck className="h-3.5 w-3.5" aria-hidden="true" />
              {t.common.kitIncluded}
            </span>
          )}
        </div>

        <div className="flex items-end justify-between gap-2">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-wider text-white/80">
              {course.classRange} • {course.ageRange}
            </p>
            <p className="mt-0.5 font-heading text-sm font-semibold text-white">
              {course.thumbnailLabel}
            </p>
          </div>
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 backdrop-blur-xs">
            <Cpu className="h-5 w-5 text-white" aria-hidden="true" />
          </div>
        </div>
      </Link>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <Badge variant="primary">{course.level}</Badge>
          <span
            className="inline-flex items-center gap-1 font-medium text-slate-600"
            title="Sample rating placeholder"
          >
            <Star
              className="h-3.5 w-3.5 fill-amber-400 text-amber-400"
              aria-hidden="true"
            />
            <span>{course.ratingPlaceholder.toFixed(1)}</span>
            <span className="text-slate-400">(Sample)</span>
          </span>
        </div>

        <h3 className="mt-3 font-heading text-base font-bold leading-snug text-slate-900 group-hover:text-[#08547A] sm:text-lg">
          <Link href={`/courses/${course.slug}`}>
            {language === "hi" && course.titleHi ? course.titleHi : course.title}
          </Link>
        </h3>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600">
          {course.shortDescription}
        </p>

        {/* Meta row */}
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-slate-100 pt-3 text-xs text-slate-600">
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-[#08547A]" aria-hidden="true" />
            {course.duration}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <FolderKanban className="h-3.5 w-3.5 text-[#F2541B]" aria-hidden="true" />
            {course.projectCount} Projects
          </span>
        </div>

        {/* Price + Action */}
        <div className="mt-auto flex items-end justify-between gap-3 pt-4">
          <div>
            <p className="text-[11px] font-medium text-slate-500">
              {course.hasKit ? "Course from" : "Course fee"}
            </p>
            <p className="font-heading text-lg font-bold text-[#08547A]">
              {formatINR(course.priceCourseOnly)}
            </p>
            {course.priceCoursePlusKit !== null && (
              <p className="text-[11px] font-medium text-[#167F2E]">
                With Kit: {formatINR(course.priceCoursePlusKit)}
              </p>
            )}
          </div>

          <Link
            href={`/courses/${course.slug}`}
            className="inline-flex min-h-10 items-center justify-center rounded-xl bg-[#F2541B] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#D9440E] sm:text-sm"
          >
            {t.common.viewCourse}
          </Link>
        </div>
      </div>
    </article>
  );
}
