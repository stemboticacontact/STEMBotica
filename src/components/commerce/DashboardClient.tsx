"use client";

import Link from "next/link";
import { Award, ExternalLink, PackageCheck, PlayCircle } from "lucide-react";
import { coursesData } from "@/data/courses";
import { Badge } from "@/components/ui/Badge";

/**
 * Mock "My Courses" dashboard for UI preview.
 * // TODO: connect to the course platform / auth later
 */
const mockEnrolled = [
  {
    course: coursesData[0],
    progressPercent: 65,
    nextLesson: "Module 3: How an LDR senses brightness",
    kitStatus: "Delivered (Sample Status)",
  },
  {
    course: coursesData[4],
    progressPercent: 30,
    nextLesson: "Module 2: Repeating cleanly with loops",
    kitStatus: "Online Course (No Kit Needed)",
  },
];

export function DashboardClient() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#A8C6B0] bg-[#EAF0E9] p-6 sm:flex-row sm:items-center">
        <div>
          <Badge variant="primary">Mock Student Dashboard</Badge>
          <h1 className="mt-2 font-heading text-2xl font-bold text-slate-900 sm:text-3xl">
            Welcome back, [Student Name]
          </h1>
          <p className="mt-1 text-sm text-slate-700">
            Sample placeholder view showing how enrolled courses, kit status, and certificates will
            appear once connected to the LMS.
          </p>
        </div>
        <Link
          href="/courses"
          className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-xl bg-[#B84B0B] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#C44D08]"
        >
          Explore More Courses
        </Link>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {mockEnrolled.map(({ course, progressPercent, nextLesson, kitStatus }) => (
          <article
            key={course.id}
            className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Badge variant="secondary">{course.category}</Badge>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-[#246447]">
                  <PackageCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  {kitStatus}
                </span>
              </div>

              <h2 className="mt-3 font-heading text-lg font-bold text-slate-900">
                {course.title}
              </h2>
              <p className="mt-1 text-xs text-slate-500">Next up: {nextLesson}</p>

              {/* Progress bar */}
              <div className="mt-4">
                <div className="flex justify-between text-xs font-semibold text-slate-700">
                  <span>Sample Progress</span>
                  <span>{progressPercent}%</span>
                </div>
                <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-[#246447]"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2.5 border-t border-slate-100 pt-4">
              <Link
                href={`/courses/${course.slug}`}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-xl bg-[#183D35] px-4 py-2 text-xs font-semibold text-white hover:bg-[#102D27]"
              >
                <PlayCircle className="h-4 w-4" aria-hidden="true" />
                Resume Course (Demo)
              </Link>
              <a
                href="https://www.tinkercad.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                Open Tinkercad
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </article>
        ))}
      </div>

      {/* Certificates Placeholder */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <div className="flex items-center gap-2.5">
          <Award className="h-5 w-5 text-[#C44D08]" aria-hidden="true" />
          <h2 className="font-heading text-lg font-bold text-slate-900">
            Certificates (Sample Placeholder)
          </h2>
        </div>
        <p className="mt-2 text-sm text-slate-600">
          Completed courses unlock downloadable certificates here once connected to the live LMS.
        </p>
      </div>
    </div>
  );
}
