"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CalendarClock,
  ChartNoAxesColumn,
  CircleHelp,
  ClipboardCheck,
  LayoutDashboard,
  LogOut,
  Menu,
  School,
  Settings,
  Users,
} from "lucide-react";
import { clearDemoRole } from "@/lib/demo-session";
import { BrandLogo } from "../layout/BrandLogo";
import { SchoolAccount, SchoolRecords, SchoolRequest, type SchoolInfo } from "./SchoolServices";
import { schoolFixtures, schools } from "./fixtures";
import {
  enrolmentCompletion,
  isCompleted,
  courseSummaries,
  filteredRoster,
  noFilters,
  schoolRoster,
  validity,
  type Filters,
  type Learner,
} from "./records";

const root = "/dashboard/school-admin/";
const card = "rounded-2xl border border-brand-primary/15 bg-white p-4 shadow-sm sm:p-5";
const link =
  "inline-flex min-h-11 items-center gap-2 rounded-xl border border-brand-primary/20 px-3 text-sm font-semibold hover:bg-brand-primary-light";
const field = "min-h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm font-normal";
const formatDate = new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeZone: "UTC" });
const date = (value: string) => formatDate.format(new Date(value));
const navigation = [
  ["Dashboard", "dashboard", LayoutDashboard],
  ["Students", "students", Users],
  ["Assigned Courses", "courses", BookOpen],
  ["Reports", "reports", ChartNoAxesColumn],
  ["Certificates", "certificates", Award],
  ["Access & Renewals", "access", CalendarClock],
  ["Help & Support", "support", CircleHelp],
  ["Account Settings", "settings", Settings],
] as const;
function Access({ expiry, today }: { expiry: string; today: string }) {
  const state = validity(expiry, today);
  return (
    <span
      className={
        "inline-block rounded-full px-2 py-1 text-xs font-semibold " +
        (state === "Active"
          ? "bg-brand-primary-light"
          : state === "Expired"
            ? "bg-red-50 text-red-800"
            : "bg-amber-50 text-amber-900")
      }
    >
      {state}
    </span>
  );
}

function Meter({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex items-center gap-3">
      <progress
        className="h-2 min-w-0 flex-1 overflow-hidden rounded-full [&::-webkit-progress-bar]:bg-[#e4eee5] [&::-webkit-progress-value]:bg-[#267457] [&::-moz-progress-bar]:bg-[#267457]"
        max={100}
        value={value}
        aria-label={label}
      />
      <span className="w-10 text-right text-sm font-semibold">{value}%</span>
    </div>
  );
}

function StudentRecord({
  learner,
  today,
  back,
  school,
}: {
  learner: Learner;
  today: string;
  back: string;
  school: SchoolInfo;
}) {
  const [request, setRequest] = useState("");
  return (
    <div className="space-y-4">
      <Link className={link} href={back}>
        <ArrowLeft size={16} aria-hidden />
        Back to Students
      </Link>
      <section className={card}>
        <h2 className="text-xl font-semibold">{learner.name}</h2>
        <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <dt className="text-slate-600">Assigned username</dt>
            <dd className="font-medium">{learner.username}</dd>
          </div>
          <div>
            <dt className="text-slate-600">Class</dt>
            <dd className="font-medium">{learner.grade}</dd>
          </div>
          <div>
            <dt className="text-slate-600">Section</dt>
            <dd className="font-medium">{learner.section}</dd>
          </div>
          <div>
            <dt className="text-slate-600">Roll number</dt>
            <dd className="font-medium">{learner.roll ?? "Not recorded"}</dd>
          </div>
        </dl>
        <div className="mt-5 flex flex-wrap gap-2">
          {["Request Password Reset", "Request Profile Correction"].map((action) => (
            <button key={action} className={link} onClick={() => setRequest(action)}>
              {action}
            </button>
          ))}
        </div>
      </section>
      <h2 className="text-lg font-semibold">Assigned courses</h2>
      {!learner.enrolments.length && (
        <p className={card + " text-sm text-slate-600"}>This student has no assigned courses.</p>
      )}
      <div className="grid gap-4 xl:grid-cols-2">
        {learner.enrolments.map((row) => (
          <article key={row.course} className={card + " space-y-3"}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-semibold">{row.course}</h3>
              <Access expiry={row.expires} today={today} />
            </div>
            <Meter value={row.progress} label={row.course + " progress"} />
            <dl className="grid gap-3 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-slate-600">Course completion</dt>
                <dd>{enrolmentCompletion(row)}</dd>
              </div>
              <div>
                <dt className="text-slate-600">Final assessment</dt>
                <dd>{row.assessment === null ? "Not attempted" : row.assessment + "%"}</dd>
              </div>
              {row.academic && (
                <>
                  <div>
                    <dt className="text-slate-600">Completed lessons</dt>
                    <dd>
                      {row.academic.completedLessons} of {row.academic.lessons}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-slate-600">Required practicals</dt>
                    <dd>
                      {row.academic.completedPracticals} of {row.academic.practicals} complete
                    </dd>
                  </div>
                  <div>
                    <dt className="text-slate-600">Passed assessments</dt>
                    <dd>
                      {row.academic.passedAssessments} of {row.academic.assessments}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-slate-600">Final pass mark</dt>
                    <dd>{row.academic.finalMark}%</dd>
                  </div>
                  <div>
                    <dt className="text-slate-600">Certificate eligibility</dt>
                    <dd>{row.academic.eligible ? "Eligible" : "Requirements outstanding"}</dd>
                  </div>
                </>
              )}
              <div>
                <dt className="text-slate-600">Last activity</dt>
                <dd>{row.lastActivity ? date(row.lastActivity) : "No activity"}</dd>
              </div>
              <div>
                <dt className="text-slate-600">Access expiry</dt>
                <dd>
                  <time dateTime={row.expires}>{date(row.expires)}</time>
                </dd>
              </div>
              <div>
                <dt className="text-slate-600">Certificate</dt>
                <dd>{row.certificate}</dd>
              </div>
            </dl>
          </article>
        ))}
      </div>
      {request && (
        <SchoolRequest
          title={request}
          school={school}
          description="This request concerns one student. The student reference will be shared through a secure channel."
          close={() => setRequest("")}
        />
      )}
    </div>
  );
}

function Directory({
  roster,
  today,
  course,
  href,
}: {
  roster: Learner[];
  today: string;
  course: string;
  href: (view: string, extras?: Record<string, string>) => string;
}) {
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("name");
  const [filters, setFilters] = useState({ ...noFilters, course });
  const choices: [keyof Filters, string, string[]][] = [
    ["grade", "Class", [...new Set(roster.map((item) => item.grade))].sort()],
    ["section", "Section", [...new Set(roster.map((item) => item.section))].sort()],
    [
      "course",
      "Course",
      courseSummaries(roster)
        .map((item) => item.course)
        .sort(),
    ],
    ["completion", "Completion status", ["Not started", "In progress", "Completed"]],
    ["access", "Access validity", ["Active", "Expiring soon", "Expired"]],
    ["certificate", "Certificate status", ["Not eligible", "Eligible", "Issued"]],
  ];
  const rows = filteredRoster(roster, search, filters, today).sort((a, b) =>
    sort === "reverse"
      ? b.name.localeCompare(a.name)
      : sort === "class"
        ? Number(a.grade) - Number(b.grade) ||
          a.section.localeCompare(b.section) ||
          a.name.localeCompare(b.name)
        : a.name.localeCompare(b.name),
  );
  function clear() {
    setSearch("");
    setFilters(noFilters);
  }
  return (
    <div className="space-y-4">
      <div className={card + " space-y-4"}>
        <div className="grid gap-3 sm:grid-cols-[2fr_1fr]">
          <label className="grid gap-1 text-sm font-semibold">
            Search students
            <input
              type="search"
              className={field}
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Name, username or roll number"
            />
          </label>
          <label className="grid gap-1 text-sm font-semibold">
            Sort by
            <select className={field} value={sort} onChange={(event) => setSort(event.target.value)}>
              <option value="name">Name A–Z</option>
              <option value="reverse">Name Z–A</option>
              <option value="class">Class and section</option>
            </select>
          </label>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {choices.map(([key, label, options]) => (
            <div className="grid gap-1" key={key}>
              <label className="text-sm font-semibold" htmlFor={"school-filter-" + key}>
                {label}
              </label>
              <select
                id={"school-filter-" + key}
                className={field}
                value={filters[key]}
                onChange={(event) => setFilters({ ...filters, [key]: event.target.value })}
              >
                <option value="">All</option>
                {options.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p role="status" className="text-sm text-slate-600">
            {rows.length} of {roster.length} students
          </p>
          <button className={link} onClick={clear}>
            Clear Filters
          </button>
        </div>
      </div>
      {rows.length ? (
        <ul className="divide-y divide-brand-primary/10 rounded-2xl border border-brand-primary/15 bg-white">
          {rows.map((learner) => (
            <li key={learner.id} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 p-4">
              <div className="min-w-0">
                <Link
                  className="inline-flex min-h-11 items-center font-semibold hover:underline"
                  href={href("students", {
                    student: learner.id,
                    ...(filters.course ? { course: filters.course } : {}),
                  })}
                >
                  {learner.name}
                </Link>
                <p className="text-xs text-slate-600">
                  Class {learner.grade}
                  {learner.section} · {learner.username}
                </p>
              </div>
              {filters.course ? (
                learner.enrolments
                  .filter((item) => item.course === filters.course)
                  .map((item) => (
                    <div
                      key={item.course}
                      className="flex flex-wrap items-center gap-2 text-sm text-slate-700"
                    >
                      <span>{item.progress}% complete</span>
                      <Access expiry={item.expires} today={today} />
                      <time dateTime={item.expires}>{date(item.expires)}</time>
                    </div>
                  ))
              ) : (
                <p className="text-sm text-slate-700">
                  {learner.enrolments.length} {learner.enrolments.length === 1 ? "course" : "courses"}
                </p>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <p className={card + " text-sm text-slate-600"}>
          {roster.length
            ? "No students match these filters."
            : "No students are assigned to this school yet."}
        </p>
      )}
    </div>
  );
}

function CourseCards({
  roster,
  today,
  directory,
}: {
  roster: Learner[];
  today: string;
  directory: (course: string) => string;
}) {
  const courses = courseSummaries(roster);
  if (!courses.length)
    return <p className={card + " text-sm text-slate-600"}>No courses are assigned to this school yet.</p>;
  return (
    <div className="grid gap-4 xl:grid-cols-3">
      {courses.map((row) => {
        const counts = { Active: 0, "Expiring soon": 0, Expired: 0 };
        for (const item of row.enrolments) counts[validity(item.expires, today)]++;
        return (
          <article className={card + " flex flex-col gap-3"} key={row.course}>
            <h3 className="font-semibold">{row.course}</h3>
            <p className="text-sm text-slate-600">
              {row.count} {row.count === 1 ? "student" : "students"} · {row.completed} of{" "}
              {row.enrolments.length} enrolments complete
            </p>
            <Meter value={row.rate} label={row.course + " completion rate"} />
            <ul aria-label="Access validity" className="flex flex-wrap gap-2 text-xs text-slate-700">
              {Object.entries(counts).map(([status, count]) => (
                <li className="rounded-lg bg-brand-primary-light px-2 py-1" key={status}>
                  {status} {count}
                </li>
              ))}
            </ul>
            <Link className={link + " mt-auto self-start"} href={directory(row.course)}>
              View Students <ArrowRight size={15} aria-hidden />
            </Link>
          </article>
        );
      })}
    </div>
  );
}

export default function SchoolAdmin({ direct }: { direct: boolean }) {
  const today = new Date().toISOString().slice(0, 10);
  const router = useRouter();
  const params = useSearchParams();
  // The selected development account is the source of scope. URL parameters never choose the school.
  const [account, setAccount] = useState<(typeof schools)[number]["id"]>("willow");
  const [menu, setMenu] = useState(false);
  const school = schools.find((item) => item.id === account)!;
  const roster = schoolRoster(schoolFixtures(today), school.id);
  const chosen = navigation.find((item) => item[1] === params.get("view")) ?? navigation[0];
  const view = chosen[1];
  const course = courseSummaries(roster).find((row) => row.course === params.get("course"))?.course ?? "";
  const requested = params.get("student");
  const learner = roster.find((row) => row.id === requested);
  const enrolments = roster.flatMap((row) => row.enrolments);
  const alerts = roster
    .flatMap((student) =>
      student.enrolments
        .filter((row) => validity(row.expires, today) === "Expiring soon")
        .map((row) => ({ student, row })),
    )
    .sort((a, b) => a.row.expires.localeCompare(b.row.expires));
  const href = (destination: string, extras: Record<string, string> = {}) =>
    root + "?" + new URLSearchParams({ view: destination, ...extras });
  const directory = (name: string) => href("students", { course: name });
  const stats = [
    ["Total students", roster.length, Users],
    ["Assigned courses", courseSummaries(roster).length, BookOpen],
    ["Completed enrolments", enrolments.filter(isCompleted).length, ClipboardCheck],
    ["Issued certificates", enrolments.filter((row) => row.certificate === "Issued").length, Award],
  ] as const;
  const nav = (
    <nav aria-label="School workspace" className="grid gap-1">
      {navigation.map(([label, destination, Icon]) => (
        <Link
          className="flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-semibold hover:bg-brand-primary-light aria-[current=page]:bg-brand-primary aria-[current=page]:text-white"
          key={destination}
          href={href(destination)}
          aria-current={view === destination ? "page" : undefined}
          onClick={() => setMenu(false)}
        >
          <Icon size={18} aria-hidden />
          {label}
        </Link>
      ))}
      <button
        className="mt-3 flex min-h-11 items-center gap-3 rounded-xl px-3 text-left text-sm font-semibold hover:bg-brand-primary-light"
        onClick={() => {
          clearDemoRole();
          router.replace("/login");
        }}
      >
        <LogOut size={18} aria-hidden />
        Sign out
      </button>
    </nav>
  );

  return (
    <div
      aria-label="School administrator workspace"
      className="min-h-dvh text-brand-primary lg:grid lg:grid-cols-[15rem_minmax(0,1fr)]"
    >
      <aside className="hidden border-r border-brand-primary/10 bg-white p-4 lg:block">
        <div className="sticky top-0 py-4">
          <BrandLogo />
          <div className="mt-6">{nav}</div>
        </div>
      </aside>
      <div className="min-w-0">
        <header className="flex items-center justify-between gap-2 border-b border-brand-primary/10 bg-white px-4 py-2 lg:hidden">
          <BrandLogo />
          <button
            className={link}
            aria-expanded={menu}
            aria-controls="school-mobile-nav"
            onClick={() => setMenu(!menu)}
          >
            <Menu size={18} aria-hidden />
            Menu
          </button>
        </header>
        {menu && (
          <div
            id="school-mobile-nav"
            className="border-b border-brand-primary/10 bg-white px-4 py-3 lg:hidden"
          >
            {nav}
          </div>
        )}
        <div className="mx-auto max-w-[1320px] space-y-5 px-4 py-6 sm:px-7 lg:py-9">
          <header className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
                <School size={17} aria-hidden />
                {school.name}
              </p>
              <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                {view === "dashboard"
                  ? "School Dashboard"
                  : view === "students" && requested
                    ? "Student Record"
                    : chosen[0]}
              </h1>
            </div>
            {direct && (
              <label className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-700">
                Preview account
                <select
                  className={field + " max-w-52"}
                  value={account}
                  onChange={(event) => {
                    const selected = schools.find((item) => item.id === event.target.value);
                    if (selected) {
                      setAccount(selected.id);
                      setMenu(false);
                      router.replace(root);
                    }
                  }}
                >
                  {schools.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name}
                    </option>
                  ))}
                </select>
              </label>
            )}
          </header>
          {view === "dashboard" && (
            <>
              <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
                {stats.map(([label, value, Icon]) => (
                  <section key={label} className={card}>
                    <Icon className="mb-3 text-[#286c54]" size={21} aria-hidden />
                    <p className="text-2xl font-bold">{value}</p>
                    <h2 className="text-sm font-medium text-slate-700">{label}</h2>
                  </section>
                ))}
              </div>
              <p className="text-sm text-slate-600">
                {enrolments.length} course enrolments ·{" "}
                {roster.filter((student) => student.enrolments.length > 0).length} students with assignments
              </p>
              <section className="space-y-3">
                <h2 className="text-lg font-semibold">Course performance</h2>
                <CourseCards roster={roster} today={today} directory={directory} />
              </section>
              <section className={card}>
                <h2 className="mb-3 flex items-center gap-2 text-lg font-semibold">
                  <CalendarClock size={19} aria-hidden />
                  Expiring in the next 30 days
                </h2>
                {alerts.length ? (
                  <ul className="divide-y divide-brand-primary/10">
                    {alerts.map(({ student, row }) => (
                      <li
                        className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-2 text-sm"
                        key={student.id + "-" + row.course}
                      >
                        <Link
                          className="min-h-11 content-center font-semibold hover:underline"
                          href={href("students", { student: student.id })}
                        >
                          {student.name}
                        </Link>
                        <span className="text-slate-600">{row.course}</span>
                        <time className="font-medium text-amber-900" dateTime={row.expires}>
                          {date(row.expires)}
                        </time>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-slate-600">No upcoming expiries.</p>
                )}
              </section>
            </>
          )}
          {view === "students" &&
            (requested ? (
              learner ? (
                <StudentRecord
                  key={learner.id}
                  learner={learner}
                  school={school}
                  today={today}
                  back={href("students", course ? { course } : {})}
                />
              ) : (
                <div className={card + " space-y-3"}>
                  <p>This student record is unavailable for this school.</p>
                  <Link href={href("students")} className={link}>
                    Back to Students
                  </Link>
                </div>
              )
            ) : (
              <Directory
                key={account + "-" + course}
                roster={roster}
                today={today}
                course={course}
                href={href}
              />
            ))}
          {view === "courses" && (
            <section className="space-y-3">
              <p className="text-sm text-slate-600">
                Each course has its own enrolment and access date, including when one student takes several
                courses.
              </p>
              <CourseCards roster={roster} today={today} directory={directory} />
            </section>
          )}
          {(view === "reports" || view === "certificates" || view === "access") && (
            <SchoolRecords
              key={school.id + "-" + view}
              mode={view}
              roster={roster}
              school={school}
              today={today}
              studentHref={(id) => href("students", { student: id })}
            />
          )}
          {(view === "settings" || view === "support") && (
            <SchoolAccount key={school.id + "-" + view} school={school} supportOnly={view === "support"} />
          )}
        </div>
      </div>
    </div>
  );
}
