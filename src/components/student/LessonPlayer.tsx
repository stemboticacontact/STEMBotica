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
import { LessonResources, Practical } from "./LessonContent";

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
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#b84708] px-4 text-sm font-semibold text-white hover:bg-[#953a07]";

export function LessonPlayer({
  course,
  back,
  storageKey,
}: {
  course: Course;
  back: string;
  storageKey: string;
}) {
  const info = identities[course.id];
  const modules = previewModules(course);
  const lessons = modules.flatMap((module) => module.lessons);
  const [record, setRecord] = useState(() => loadProgress(storageKey));
  const liveRecord = useRef(record);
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
  const [autoNext, setAutoNext] = useState(false);
  const [playNext, setPlayNext] = useState(false);
  const [collapsed, collapse] = useState(false);
  const [announcement, announce] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  const lesson = lessons[active];
  const activeModule = modules.find((module) => module.lessons.some((item) => item.id === lesson.id))!;
  const [expanded, expand] = useState<string[]>([activeModule.title]);
  const completed = new Set([
    ...lessons.slice(0, course.completed).map((item) => item.id),
    ...record.completed,
  ]);
  const count = lessons.filter((item) => completed.has(item.id)).length;
  const percent = Math.floor((100 * count) / lessons.length);
  const locked = (item: Lesson, done: Set<string>) => !!item.requires?.some((id) => !done.has(id));
  const next = lessons[active + 1];
  const KindIcon = kinds[lesson.kind].icon;

  function remember(change: Partial<typeof record>, render = true) {
    const updated = { ...liveRecord.current, ...change };
    liveRecord.current = updated;
    saveProgress(storageKey, updated);
    if (render) setRecord(updated);
  }
  function navigate(index: number, done = completed, autoplay = false) {
    const target = lessons[index];
    if (!target || locked(target, done)) return;
    remember({ lastLesson: target.id });
    setActive(index);
    setPlayNext(autoplay);
    const destinationModule = modules.find((item) => item.lessons.some((entry) => entry.id === target.id))!;
    expand((previous) =>
      previous.includes(destinationModule.title) ? previous : [...previous, destinationModule.title],
    );
    requestAnimationFrame(() => heading.current?.focus());
  }
  function finish(autoplay = false) {
    const done = new Set([...completed, lesson.id]);
    remember({ completed: [...done], lastLesson: lesson.id });
    if (next && !locked(next, done)) navigate(active + 1, done, autoplay);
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
                      className="flex min-h-12 w-full items-center gap-2 rounded-lg p-2 text-left text-sm hover:bg-brand-primary-light aria-[current=step]:bg-brand-primary-light disabled:text-slate-600"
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
          <Link
            href={"/courses/" + info.slug + "/#overview"}
            className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold hover:underline"
          >
            Course Overview
            <ArrowRight size={16} aria-hidden />
          </Link>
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
                    if (autoNext && next) finish(next.kind === "video");
                  }}
                />
                <p className="text-xs text-slate-600">
                  Development preview uses the public course overview clip as sample media.
                </p>
              </>
            )}
            {lesson.methods && <Practical key={lesson.id} methods={lesson.methods} />}
            {lesson.kind === "project" && (
              <div className="space-y-3 text-sm leading-relaxed">
                <p>
                  Design a small repeatable test. Define the input, record three observations and compare your
                  results.
                </p>
                <p>Use the worksheet below to document what changed and what stayed the same.</p>
              </div>
            )}
            {lesson.kind === "assessment" && (
              <div className="space-y-3 text-sm leading-relaxed">
                <p>
                  Explain how you would decide whether an unexpected result comes from an input, a setup error
                  or the output.
                </p>
                <p>This is a reflection prompt. Assessments and scoring are outside this preview.</p>
              </div>
            )}
            <div className="flex flex-wrap items-center gap-2 border-t border-[#183d35]/10 pt-4">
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
              {(!completed.has(lesson.id) || next) && (
                <button className={primary} onClick={() => finish()}>
                  {next
                    ? "Complete & Next"
                    : lesson.kind === "assessment"
                      ? "Mark Reviewed"
                      : "Complete Lesson"}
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
                href={supportLink("student", info.slug)}
                className="inline-flex min-h-11 items-center text-sm font-semibold underline underline-offset-4"
              >
                Student Support
              </Link>
            </div>
            <p role="status" className="text-sm empty:hidden">
              {announcement}
            </p>
          </section>
          <details className={panel + " lg:hidden"}>
            <summary className="cursor-pointer font-semibold">Course Curriculum</summary>
            <div className="mt-4">{curriculum("mobile")}</div>
          </details>
          <LessonResources
            key={lesson.id}
            showCode={lesson.kind === "project" || lesson.kind === "practical"}
          />
        </div>
        <aside
          id="desktop-curriculum"
          className={(collapsed ? "hidden" : "hidden lg:block") + " " + panel + " min-w-0"}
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
