"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  FlaskConical,
  Lock,
  PanelRightClose,
  PanelRightOpen,
  PlayCircle,
  Wrench,
} from "lucide-react";
import { identities } from "@/data/courseIdentity";
import { supportLink } from "@/lib/support";
import type { Course } from "./learning";
import { type Lesson, previewModules, previewVideo } from "./lesson-data";
import { loadProgress, saveProgress } from "./lesson-progress";
import { LessonVideo } from "./LessonVideo";
import { LessonResources, Practical, practicalChecklist } from "./LessonContent";

import { AssessmentPanel } from "./AssessmentPanel";
import { assessmentResult, courseCompletion } from "./course-completion";
import { recordResult, type Assessment } from "./assessment-data";
import { CourseCompletion } from "./CourseCompletion";

import { actionStyles } from "@/lib/siteStyles";

const kinds = {
  video: { label: "Video", icon: PlayCircle },
  practical: { label: "Practical", icon: FlaskConical },
  project: { label: "Project", icon: Wrench },
  assessment: { label: "Assessment", icon: ClipboardCheck },
};
const panel = "rounded-2xl border border-[#183d35]/10 bg-white p-4 shadow-sm sm:p-6";
const secondary =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[#183d35]/20 px-3 text-sm font-semibold hover:bg-brand-primary-light disabled:opacity-45";
const primary =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 text-sm font-semibold " + actionStyles.purchase;

export function LessonPlayer({
  course,
  back,
  storageKey,
  certificateHref,
}: {
  course: Course;
  back: string;
  storageKey: string;
  certificateHref: string;
}) {
  const info = identities[course.id];
  const modules = previewModules(course);
  const lessons = modules.flatMap((module) => module.lessons);
  const [record, setRecord] = useState(() => loadProgress(storageKey));
  const liveRecord = useRef(record);
  const mobileCurriculum = useRef<HTMLDetailsElement>(null);
  const [active, setActive] = useState(() => {
    const initial = lessons.findIndex(
      (lesson) =>
        lesson.id === record.lastLesson &&
        lesson.requires?.every(
          (id) =>
            record.completed.includes(id) ||
            lessons.slice(0, course.completed).some((item) => item.id === id),
        ) !== false,
    );
    return initial >= 0 ? initial : Math.min(course.completed, lessons.length - 1);
  });
  const [showOverview, setShowOverview] = useState(false);
  const [autoNext, setAutoNext] = useState(false);
  const [playNext, setPlayNext] = useState(false);
  const [collapsed, collapse] = useState(false);
  const [announcement, announce] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  const lesson = lessons[active];
  const activeModule = modules.find((module) => module.lessons.some((item) => item.id === lesson.id))!;
  const [expanded, expand] = useState<string[]>([activeModule.title]);
  const completion = courseCompletion(course, lessons, record);
  const completed = completion.done;
  const { plan } = completion;
  const knowledgeLesson = lessons.find((item) => item.kind === "video" && item.title === course.lesson);
  const assessment =
    lesson.kind === "assessment"
      ? plan.final
      : lesson.kind === "project"
        ? plan.module
        : lesson.id === knowledgeLesson?.id
          ? plan.knowledge
          : undefined;
  const assessmentRequired = assessment && (assessment.id !== "knowledge" || plan.knowledgeRequired);
  const result = assessment && assessmentResult(course, record, assessment);
  const needPass = assessmentRequired && (result?.best ?? -1) < assessment.passingMark;
  const checks = Object.fromEntries(
    (lesson.methods ?? []).map((method) => [
      method.id,
      record.practicalChecks?.[lesson.id + "-" + method.id] ?? [],
    ]),
  );
  const needChecklist =
    lesson.methods &&
    !Object.values(checks).some((values) => practicalChecklist.every((item) => values.includes(item)));
  const canComplete = completed.has(lesson.id) || (!needPass && !needChecklist);
  const count = lessons.filter((item) => completed.has(item.id)).length;
  const percent = Math.floor((100 * count) / lessons.length);
  const locked = (item: Lesson, done: Set<string>) => !!item.requires?.some((id) => !done.has(id));
  const next = lessons[active + 1];
  const KindIcon = kinds[lesson.kind].icon;

  function remember(change: Partial<typeof record>, render = true) {
    const updated = { ...liveRecord.current, ...change };
    if (render && !updated.completedOn && courseCompletion(course, lessons, updated).complete) {
      updated.completedOn = new Date().toISOString().slice(0, 10);
    }
    liveRecord.current = updated;
    saveProgress(storageKey, updated);
    if (render) setRecord(updated);
  }
  function navigate(index: number, done = completed, autoplay = false) {
    const target = lessons[index];
    if (!target || locked(target, done)) return;
    remember({ lastLesson: target.id });
    setActive(index);
    announce("");
    setShowOverview(false);
    setPlayNext(autoplay);
    const destinationModule = modules.find((item) => item.lessons.some((entry) => entry.id === target.id))!;
    expand((previous) =>
      previous.includes(destinationModule.title) ? previous : [...previous, destinationModule.title],
    );
    if (mobileCurriculum.current) mobileCurriculum.current.open = false;
    requestAnimationFrame(() => heading.current?.focus());
  }
  function submitAssessment(item: Assessment, score: number) {
    const nextResult = recordResult(assessmentResult(course, liveRecord.current, item), score);
    const assessments = { ...liveRecord.current.assessments, [item.id]: nextResult };
    const done = new Set(completed);
    if (item.id === "final" && nextResult.best >= item.passingMark) done.add(lesson.id);
    remember({ assessments, completed: [...done], lastLesson: lesson.id });
  }
  function finish() {
    if (!canComplete) return;
    const done = new Set([...completed, lesson.id]);
    remember({ completed: [...done], lastLesson: lesson.id });
    if (next && !locked(next, done)) navigate(active + 1, done);
    else announce("Lesson marked complete.");
  }

  const curriculum = (surface: string) => (
    <div className="space-y-2">
      {modules.map((module) => {
        const open = expanded.includes(module.title);
        const index = modules.indexOf(module);
        return (
          <section key={module.title} className="overflow-hidden rounded-xl border border-[#183d35]/15">
            <h3>
              <button
                className="flex min-h-12 w-full items-center justify-between gap-2 px-3 py-2 text-left text-sm font-semibold"
                aria-controls={surface + "-module-" + index}
                aria-expanded={open}
                onClick={() =>
                  expand((previous) =>
                    open ? previous.filter((title) => title !== module.title) : [...previous, module.title],
                  )
                }
              >
                {module.title}
                <ChevronDown size={16} className={open ? "rotate-180 shrink-0" : "shrink-0"} aria-hidden />
              </button>
            </h3>
            <ul
              id={surface + "-module-" + index}
              hidden={!open}
              className="border-t border-[#183d35]/10 p-1.5"
            >
              {module.lessons.map((item) => {
                const Icon = kinds[item.kind].icon,
                  isLocked = locked(item, completed);
                const done = completed.has(item.id);
                return (
                  <li key={item.id}>
                    <button
                      className="flex min-h-12 w-full items-center gap-2 rounded-lg p-2 text-left text-sm border border-transparent hover:bg-brand-primary-light aria-[current=step]:border-brand-primary/25 aria-[current=step]:bg-brand-primary-light disabled:text-slate-600"
                      disabled={isLocked}
                      aria-current={item.id === lesson.id ? "step" : undefined}
                      onClick={() => navigate(lessons.indexOf(item))}
                    >
                      <Icon size={17} className="shrink-0" aria-hidden />
                      <span className="min-w-0 flex-1">
                        <span className="block font-medium">{item.title}</span>
                        <span className="block text-xs text-slate-600">
                          {kinds[item.kind].label}
                          {isLocked ? " · Complete the project first" : done ? " · Completed" : ""}
                        </span>
                      </span>
                      {isLocked ? (
                        <Lock size={15} aria-hidden />
                      ) : done ? (
                        <CheckCircle2 size={16} aria-hidden />
                      ) : null}
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </div>
  );

  return (
    <div className="mx-auto max-w-[1450px] px-3 pb-10 pt-4 text-brand-primary sm:px-7 sm:pt-7">
      <header className="mb-5 space-y-2">
        <div className="flex flex-wrap justify-between gap-x-3">
          <Link
            href={back}
            className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold hover:underline"
          >
            <ArrowLeft size={16} aria-hidden />
            Back to My Courses
          </Link>
          <button
            aria-expanded={showOverview}
            className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold hover:underline"
            onClick={() => setShowOverview(!showOverview)}
          >
            {showOverview ? "Hide Course Overview" : "Course Overview"}
            <ChevronDown size={16} aria-hidden />
          </button>
        </div>
        <div className="grid items-end gap-3 sm:grid-cols-[minmax(0,1fr)_16rem]">
          <h1 className="text-2xl font-bold sm:text-3xl">{info.title}</h1>
          <div>
            <p className="mb-1 flex justify-between gap-2 text-xs font-medium">
              <span>
                {count} of {lessons.length} lessons complete
              </span>
              <span>{percent}%</span>
            </p>
            <progress
              className="block h-2 w-full overflow-hidden rounded-full [&::-webkit-progress-bar]:bg-[#dae6dc] [&::-webkit-progress-value]:bg-[#277357] [&::-moz-progress-bar]:bg-[#277357]"
              value={count}
              max={lessons.length}
              aria-label="Overall course progress"
            />
          </div>
        </div>
      </header>

      <div
        className={
          collapsed
            ? "lg:mx-auto lg:max-w-5xl"
            : "grid items-start gap-5 lg:grid-cols-[minmax(0,7fr)_minmax(0,3fr)]"
        }
      >
        <div className="min-w-0 space-y-5">
          {showOverview && (
            <CourseCompletion
              state={completion}
              course={course}
              record={record}
              certificateHref={certificateHref}
              showOverview
              overviewHref={"/courses/" + info.slug + "/#overview"}
            />
          )}
          <details
            ref={mobileCurriculum}
            className="group rounded-xl border border-brand-primary/20 bg-white lg:hidden"
          >
            <summary className="flex min-h-12 cursor-pointer list-none items-center gap-2 px-3 py-2 text-sm font-semibold text-brand-primary [&::-webkit-details-marker]:hidden">
              <BookOpen size={18} aria-hidden />
              Course Curriculum
              <ChevronDown size={16} aria-hidden className="ml-auto shrink-0 group-open:rotate-180" />
            </summary>
            <div className="border-t border-brand-primary/10 p-3">{curriculum("mobile")}</div>
          </details>
          <section className={panel + " space-y-5"} aria-labelledby="lesson-title">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <p className="mb-1 flex items-center gap-2 text-xs font-medium text-slate-600">
                  <KindIcon size={16} aria-hidden />
                  {kinds[lesson.kind].label} · Lesson {active + 1}
                </p>
                <h2
                  ref={heading}
                  tabIndex={-1}
                  id="lesson-title"
                  className="text-xl font-semibold sm:text-2xl"
                >
                  {lesson.title}
                </h2>
              </div>
              <button
                className={secondary.replace("inline-flex", "hidden lg:inline-flex")}
                aria-expanded={!collapsed}
                aria-controls="desktop-curriculum"
                onClick={() => collapse(!collapsed)}
              >
                {collapsed ? (
                  <PanelRightOpen size={17} aria-hidden />
                ) : (
                  <PanelRightClose size={17} aria-hidden />
                )}
                {collapsed ? "Show curriculum" : "Hide curriculum"}
              </button>
            </div>
            {lesson.kind === "video" && (
              <>
                <LessonVideo
                  key={lesson.id}
                  sources={[{ src: previewVideo(course.id), quality: "Source" }]}
                  poster={(process.env.NEXT_PUBLIC_BASE_PATH || "") + "/images/" + info.slug + "-v2.webp"}
                  position={liveRecord.current.positions[lesson.id] ?? 0}
                  autoplay={playNext}
                  onPosition={(position) =>
                    remember({ positions: { ...liveRecord.current.positions, [lesson.id]: position } }, false)
                  }
                  onEnd={() => {
                    if (!autoNext || !next) return;
                    if (needPass && !completed.has(lesson.id)) {
                      announce("Pass the knowledge check before autoplay can continue.");
                      return;
                    }
                    navigate(active + 1, completed, next.kind === "video");
                  }}
                />
                <p className="text-xs text-slate-600">
                  Development preview uses the public course overview clip as sample media.
                </p>
              </>
            )}
            {lesson.methods && (
              <Practical
                key={lesson.id}
                methods={lesson.methods}
                checks={checks}
                onChecks={(method, values) =>
                  remember({
                    practicalChecks: {
                      ...liveRecord.current.practicalChecks,
                      [lesson.id + "-" + method]: values,
                    },
                  })
                }
              />
            )}
            {lesson.kind === "project" && (
              <div className="space-y-3 text-sm leading-relaxed">
                <p>
                  Design a small repeatable test. Define the input, record three observations and compare your
                  results.
                </p>
                <p>Use the worksheet below to document what changed and what stayed the same.</p>
              </div>
            )}
            {assessment && (
              <AssessmentPanel
                key={lesson.id + "-" + assessment.id}
                assessment={assessment}
                result={result}
                onSubmit={(score) => submitAssessment(assessment, score)}
                onContinue={
                  assessment.id === "final"
                    ? () => document.getElementById("completion-title")?.scrollIntoView({ block: "start" })
                    : finish
                }
              />
            )}
            {!canComplete && !completed.has(lesson.id) && lesson.kind !== "assessment" && (
              <p className="text-sm text-slate-600">
                {needChecklist
                  ? "Check off one practical method to mark this lesson complete."
                  : "Pass the assessment to mark this lesson complete."}
              </p>
            )}
            <div className="grid grid-cols-2 items-center gap-2 border-t border-brand-primary/10 pt-4 sm:flex sm:flex-wrap">
              <button className={secondary} disabled={active === 0} onClick={() => navigate(active - 1)}>
                <ArrowLeft size={15} aria-hidden />
                Previous Lesson
              </button>
              <button
                className={secondary}
                disabled={!next || locked(next, completed)}
                onClick={() => navigate(active + 1)}
              >
                Next Lesson
                <ArrowRight size={15} aria-hidden />
              </button>
              {lesson.kind !== "assessment" && (!completed.has(lesson.id) || next) && (
                <button
                  className={primary + " col-span-2 sm:ml-auto disabled:opacity-45"}
                  disabled={!canComplete}
                  onClick={() => finish()}
                >
                  {next ? "Complete & Next" : "Complete Lesson"}
                </button>
              )}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-x-4">
              <label className="flex min-h-11 items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  className="size-4 accent-[#183d35]"
                  checked={autoNext}
                  onChange={(e) => setAutoNext(e.target.checked)}
                />
                Autoplay next lesson
              </label>
              <Link
                href={supportLink(
                  "student",
                  info.slug,
                  lesson.kind === "practical"
                    ? "practical"
                    : lesson.kind === "assessment"
                      ? "assessment"
                      : "lesson",
                )}
                className="inline-flex min-h-11 items-center text-sm font-semibold underline underline-offset-4"
              >
                Student Support
              </Link>
            </div>
            <p role="status" className="text-sm empty:hidden">
              {announcement}
            </p>
          </section>

          {!showOverview && (lesson.kind === "assessment" || completion.complete) && (
            <CourseCompletion
              state={completion}
              course={course}
              record={record}
              certificateHref={certificateHref}
              showOverview={false}
              overviewHref=""
            />
          )}
          <LessonResources
            key={lesson.id}
            showCode={lesson.kind === "project" || lesson.kind === "practical"}
          />
        </div>
        <aside
          id="desktop-curriculum"
          className={(collapsed ? "hidden" : "hidden lg:block") + " " + panel + " min-w-0 lg:sticky lg:top-4 lg:max-h-[calc(100dvh-2rem)] lg:overflow-y-auto"}
        >
          <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold">
            <BookOpen aria-hidden size={19} />
            Course Curriculum
          </h2>
          {curriculum("desktop")}
        </aside>
      </div>
    </div>
  );
}
