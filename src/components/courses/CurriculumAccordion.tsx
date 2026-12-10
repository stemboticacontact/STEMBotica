"use client";

import { siteStyles } from "@/lib/siteStyles";
import React, { useState } from "react";
import { ChevronDown, Code2, FileQuestion, MonitorPlay, Wrench } from "lucide-react";
import { Assessment } from "./Assessment";
import type { CourseItem } from "@/data/courses";

const typeIcon = {
  video: MonitorPlay,
  simulation: Code2,
  project: Wrench,
  quiz: FileQuestion,
};

export function CurriculumAccordion({ course }: { course: CourseItem }) {
  const [openModuleId, setOpenModuleId] = useState<string | null>(course.modules[0]?.id ?? null);

  return (
    <div className={`${siteStyles.card} divide-y divide-slate-200 overflow-hidden`}>
      {course.modules.map((mod, index) => {
        const isOpen = openModuleId === mod.id;
        return (
          <div key={mod.id}>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenModuleId(isOpen ? null : mod.id)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-slate-50 cursor-pointer"
            >
              <div>
                <h3 className="font-heading text-sm font-bold text-slate-900 sm:text-base">
                  {mod.title}
                </h3>
                <p className="mt-0.5 text-xs text-slate-500">
                  {mod.lessons.length} lessons • {mod.duration}
                </p>
              </div>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-[#183D35] transition-transform duration-150 ${
                  isOpen ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>

            {isOpen && (
              <ul className="border-t border-slate-100 bg-slate-50/70 divide-y divide-slate-100">
                {mod.lessons.map((lesson) => {
                  const Icon = typeIcon[lesson.type];
                  return (
                    <li
                      key={lesson.title}
                      className="flex items-center justify-between gap-3 px-5 py-3 text-sm"
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        <Icon className="h-4 w-4 shrink-0 text-[#183D35]" aria-hidden="true" />
                        <span className="break-words text-slate-800">{lesson.title}</span>
                        {lesson.isPreview && (
                          <span className="shrink-0 rounded-full bg-[#EDF3EB] px-2 py-0.5 text-[11px] font-semibold text-[#183D35]">
                            Planned preview
                          </span>
                        )}
                      </div>
                      <span className="shrink-0 text-xs text-slate-500">{lesson.duration}</span>
                    </li>
                  );
                })}
                <li><Assessment slug={course.slug} title={course.title} moduleIndex={index}/></li>
              </ul>
            )}
          </div>
        );
      })}
    </div>
  );
}
