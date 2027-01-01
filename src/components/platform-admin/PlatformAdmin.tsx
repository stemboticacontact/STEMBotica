"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import {
  ArrowLeft,
  Award,
  BookOpen,
  ClipboardList,
  LayoutDashboard,
  LogOut,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  School as SchoolIcon,
  ShieldCheck,
  Upload,
  Users,
} from "lucide-react";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { clearDemoRole } from "@/lib/demo-session";
import { isCompleted, validity } from "../school-admin/records";
import Actions, { type Action } from "./Actions";
import {
  AssignmentSummary,
  Dashboard,
  EnrolmentDirectory,
  SchoolDirectory,
  StudentDirectory,
} from "./Directories";
import Onboarding from "./Onboarding";
import CourseStudio from "./studio/CourseStudio";
import Certificates, { type CertificateChange } from "./studio/Certificates";
import { studioCourses } from "./studio/fixtures";
import type { LearningRecord } from "./studio/model";
import { courses, previewRecords } from "./fixtures";
import {
  assignmentProblem,
  canManageRestricted,
  newAssignment,
  renewAssignment,
  studentExists,
  type AdminRole,
  type Records,
  type Student,
} from "./model";
import {
  caption,
  Empty,
  heading,
  panel,
  prettyDate,
  primary,
  secondary,
} from "./ui";

const navigation = [
  ["Dashboard", "dashboard", LayoutDashboard],
  ["Students", "students", Users],
  ["Schools", "schools", SchoolIcon],
  ["Bulk Onboarding", "onboarding", Upload],
  ["Enrolments", "enrolments", ClipboardList],
  ["Course Management", "courses", BookOpen],
  ["Certificates", "certificates", Award],
  ["School Administrator Access", "school-access", ShieldCheck],
] as const;

function appendAssignments(
  records: Records,
  students: Student[],
  courseIds: string[],
  today: string,
) {
  const additions = students.flatMap((student) =>
    courseIds.flatMap((id) => {
      const course = courses.find((item) => item.id === id);
      return course &&
        !assignmentProblem(records.assignments, student, id, today)
        ? [newAssignment(student, id, course.title, today)]
        : [];
    }),
  );
  return [...records.assignments, ...additions];
}

export default function PlatformAdmin({ role }: { role: AdminRole }) {
  const params = useSearchParams();
  const empty = params.get("scenario") === "empty";
  return <Administration key={role + ":" + empty} role={role} empty={empty} />;
}

function Administration({ role, empty }: { role: AdminRole; empty: boolean }) {
  const [today] = useState(() => new Date().toISOString().slice(0, 10));
  const [records, setRecords] = useState(() => previewRecords(today, empty));
  const [studio, setStudio] = useState(() => studioCourses(empty));
  const [learning, setLearning] = useState<Record<string, LearningRecord>>({});
  const [certificateChanges, setCertificateChanges] = useState<
    Record<string, CertificateChange>
  >({});
  const [collapsed, setCollapsed] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [action, setAction] = useState<Action>();
  const [notification, notify] = useState("");
  const params = useSearchParams();
  const router = useRouter();
  const restricted = canManageRestricted(role);
  const roleTitle = restricted ? "Super Admin" : "Platform Admin";
  const links = navigation.filter(
    (item) => restricted || item[1] !== "school-access",
  );
  const chosen =
    links.find((item) => item[1] === params.get("view")) ?? links[0];
  const view = chosen[1];
  const root = "/dashboard/" + role;
  const href = (destination: string, extras: Record<string, string> = {}) =>
    root +
    "/?" +
    new URLSearchParams({
      view: destination,
      ...(empty ? { scenario: "empty" } : {}),
      ...extras,
    });
  const studentId = view === "students" ? params.get("student") : null;
  const student = records.students.find((item) => item.id === studentId);
  const schoolId = view === "schools" ? params.get("school") : null;
  const school = records.schools.find(
    (item) => item.id === (schoolId || student?.schoolId),
  );
  const title = studentId
    ? "Student Record"
    : schoolId
      ? "School Record"
      : view === "dashboard"
        ? "Administration Dashboard"
        : chosen[0];

  function open(next: Action) {
    notify("");
    setAction(next);
  }
  const signOut = () => {
    clearDemoRole();
    router.replace("/login");
  };
  const nav = (compact: boolean) => (
    <nav aria-label="Administration" className="grid gap-1">
      {links.map(([label, destination, Icon]) => (
        <Link
          key={destination}
          href={href(destination)}
          aria-label={compact ? label : undefined}
          title={compact ? label : undefined}
          aria-current={view === destination ? "page" : undefined}
          onClick={() => {
            setMobile(false);
            notify("");
          }}
          className={
            "flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm font-semibold hover:bg-brand-primary-light aria-[current=page]:bg-brand-primary aria-[current=page]:text-white " +
            (compact ? "justify-center px-1" : "")
          }
        >
          <Icon size={19} className="shrink-0" aria-hidden />
          {!compact && label}
        </Link>
      ))}
      <button
        type="button"
        aria-label="Sign out"
        onClick={signOut}
        title={compact ? "Sign out" : undefined}
        className={
          "mt-2 flex min-h-11 items-center gap-3 rounded-lg px-3 text-left text-sm font-semibold hover:bg-brand-primary-light " +
          (compact ? "justify-center px-1" : "")
        }
      >
        <LogOut size={19} aria-hidden />
        {!compact && "Sign out"}
      </button>
    </nav>
  );

  const schoolStudents = school
    ? records.students.filter((item) => item.schoolId === school.id)
    : [];
  const schoolAssignments = records.assignments.filter((item) =>
    schoolStudents.some((person) => person.id === item.studentId),
  );
  return (
    <div
      aria-label="Platform administration workspace"
      className={
        "min-h-dvh bg-[#f6f5ef] text-brand-primary lg:grid " +
        (collapsed
          ? "lg:grid-cols-[4.5rem_minmax(0,1fr)]"
          : "lg:grid-cols-[16rem_minmax(0,1fr)]")
      }
    >
      <aside className="hidden border-r border-brand-primary/12 bg-white lg:block">
        <div className="sticky top-0 max-h-dvh overflow-y-auto p-3">
          {!collapsed && (
            <div className="px-2 pt-3">
              <BrandLogo />
            </div>
          )}
          <button
            type="button"
            className={
              secondary + " my-3 " + (collapsed ? "w-full px-1" : "ml-2")
            }
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            onClick={() => setCollapsed(!collapsed)}
          >
            {collapsed ? (
              <PanelLeftOpen size={18} aria-hidden />
            ) : (
              <>
                <PanelLeftClose size={18} aria-hidden /> Collapse
              </>
            )}
          </button>
          {nav(collapsed)}
        </div>
      </aside>
      <div className="min-w-0">
        <header className="flex items-center justify-between gap-2 border-b border-brand-primary/12 bg-white px-4 py-2 lg:hidden">
          <BrandLogo />
          <button
            className={secondary}
            aria-expanded={mobile}
            aria-controls="platform-mobile-menu"
            onClick={() => setMobile(!mobile)}
          >
            <Menu size={17} aria-hidden /> Menu
          </button>
        </header>
        <div
          hidden={!mobile}
          id="platform-mobile-menu"
          className="border-b border-brand-primary/12 bg-white p-3 lg:hidden"
        >
          {nav(false)}
        </div>
        <div className="mx-auto max-w-[1380px] space-y-4 px-4 py-6 sm:px-7 sm:py-8">
          <header className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="mb-1 text-sm font-semibold text-[#28604e]">
                {roleTitle} · Development preview
              </p>
              <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                {title}
              </h1>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link
                className={secondary}
                href={
                  "/dashboard/" +
                  (restricted ? "platform-admin" : "super-admin") +
                  "/" +
                  (empty ? "?scenario=empty" : "")
                }
              >
                Preview {restricted ? "Platform Admin" : "Super Admin"}
              </Link>
              <Link
                className={secondary}
                href={empty ? root + "/" : root + "/?scenario=empty"}
              >
                {empty ? "Sample records" : "Empty workspace"}
              </Link>
            </div>
          </header>
          {view === "dashboard" && (
            <p className={caption}>
              Fictional data. Changes last for this visit.
            </p>
          )}
          {notification && (
            <p
              role="status"
              className="rounded-lg bg-brand-primary-light px-3 py-2 text-sm font-semibold"
            >
              {notification}
            </p>
          )}
          {view === "dashboard" && (
            <Dashboard records={records} today={today} href={href} />
          )}
          {view === "students" && !studentId && (
            <>
              <button
                className={primary}
                onClick={() =>
                  open({
                    kind: "student",
                    schoolId: params.get("school") || undefined,
                  })
                }
              >
                Create student
              </button>
              <StudentDirectory
                key={params.toString()}
                records={records}
                href={href}
                initialSchool={params.get("school") ?? ""}
                initialStatus={params.get("status") ?? ""}
              />
            </>
          )}
          {view === "students" && studentId && (
            <>
              <Link
                className={secondary}
                href={href(
                  "students",
                  school ? { school: school.id } : undefined,
                )}
              >
                <ArrowLeft size={16} aria-hidden /> Students
              </Link>
              {student ? (
                <>
                  <section className={panel + " space-y-3"}>
                    <div>
                      <h2 className={heading + " break-words"}>
                        {student.name}
                      </h2>
                      <p className={caption + " break-all"}>
                        {student.username} · {student.status}
                      </p>
                      <p className={caption}>
                        {school ? (
                          <>
                            <Link
                              className="underline"
                              href={href("schools", { school: school.id })}
                            >
                              {school.name}
                            </Link>{" "}
                            · Class {student.grade} · Section {student.section}
                            {student.roll && " · Roll " + student.roll}
                          </>
                        ) : (
                          "Personal account"
                        )}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <button
                        className={secondary}
                        onClick={() => open({ kind: "student", student })}
                      >
                        Correct profile
                      </button>
                      <button
                        className={secondary}
                        disabled={student.status !== "Active"}
                        onClick={() => open({ kind: "reset", student })}
                      >
                        Prepare password reset
                      </button>
                      <button
                        className={secondary}
                        disabled={student.status === "Archived" && !restricted}
                        onClick={() =>
                          open({
                            kind: "status",
                            student,
                            status:
                              student.status === "Active"
                                ? "Suspended"
                                : "Active",
                          })
                        }
                      >
                        {student.status === "Active"
                          ? "Suspend account"
                          : "Reactivate account"}
                      </button>
                      {restricted && student.status !== "Archived" && (
                        <button
                          className={secondary}
                          onClick={() =>
                            open({
                              kind: "status",
                              student,
                              status: "Archived",
                            })
                          }
                        >
                          Archive account
                        </button>
                      )}
                      <button
                        className={primary}
                        disabled={
                          student.status !== "Active" ||
                          Boolean(school && school.status !== "Active")
                        }
                        onClick={() => open({ kind: "assign", student })}
                      >
                        Assign courses
                      </button>
                    </div>
                  </section>
                  <section className={panel + " space-y-3"}>
                    <h2 className={heading}>Academic records</h2>
                    {records.assignments
                      .filter((row) => row.studentId === student.id)
                      .map((row) => (
                        <article
                          key={row.id}
                          className="space-y-2 rounded-xl border border-brand-primary/12 p-3"
                        >
                          <AssignmentSummary row={row} today={today} />
                          <p className={caption}>
                            {row.source} · Activated{" "}
                            {prettyDate(row.activation)}
                            {row.order ? " · Order " + row.order : ""}
                          </p>
                          {row.academic && (
                            <dl className="grid gap-2 text-sm sm:grid-cols-2">
                              <div>
                                <dt>Lessons completed</dt>
                                <dd className="font-semibold">
                                  {row.academic.completedLessons} of{" "}
                                  {row.academic.lessons}
                                </dd>
                              </div>
                              <div>
                                <dt>Required practicals completed</dt>
                                <dd className="font-semibold">
                                  {row.academic.completedPracticals} of{" "}
                                  {row.academic.practicals}
                                </dd>
                              </div>
                              <div>
                                <dt>Required assessments passed</dt>
                                <dd className="font-semibold">
                                  {row.academic.passedAssessments} of{" "}
                                  {row.academic.assessments}
                                </dd>
                              </div>
                              <div>
                                <dt>Final assessment result</dt>
                                <dd className="font-semibold">
                                  {row.assessment === null
                                    ? "Pending"
                                    : row.assessment +
                                      "% · " +
                                      row.academic.finalMark +
                                      "% required"}
                                </dd>
                              </div>
                            </dl>
                          )}
                        </article>
                      ))}
                    {!records.assignments.some(
                      (row) => row.studentId === student.id,
                    ) && <p className={caption}>No course assignments yet.</p>}
                  </section>
                </>
              ) : (
                <Empty>
                  This student record is unavailable in the current preview.
                </Empty>
              )}
            </>
          )}
          {view === "schools" && !schoolId && (
            <>
              {restricted && (
                <button
                  className={primary}
                  onClick={() => open({ kind: "school" })}
                >
                  Create school
                </button>
              )}
              <SchoolDirectory
                schools={records.schools}
                records={records}
                href={href}
              />
            </>
          )}
          {view === "schools" && schoolId && (
            <>
              <Link className={secondary} href={href("schools")}>
                <ArrowLeft size={16} aria-hidden /> Schools
              </Link>
              {school ? (
                <>
                  <section className={panel + " space-y-3"}>
                    <h2 className={heading}>{school.name}</h2>
                    <dl className="grid gap-3 text-sm sm:grid-cols-2">
                      <div>
                        <dt className={caption}>School ID</dt>
                        <dd className="font-semibold">
                          {school.id.toUpperCase()}
                        </dd>
                      </div>
                      <div>
                        <dt className={caption}>Coordinator</dt>
                        <dd className="break-all">
                          {school.coordinator} · {school.email}
                        </dd>
                      </div>
                      <div>
                        <dt className={caption}>School administrator</dt>
                        <dd className="break-all">
                          {school.administrator} · {school.status}
                        </dd>
                      </div>
                      <div>
                        <dt className={caption}>Commercial reference</dt>
                        <dd>
                          {school.commercialReference || "No commercial record"}
                        </dd>
                      </div>
                    </dl>
                    <div className="flex flex-wrap gap-2">
                      <button
                        className={secondary}
                        onClick={() => open({ kind: "school", school })}
                      >
                        Correct school profile
                      </button>
                      {restricted && (
                        <button
                          className={secondary}
                          onClick={() => open({ kind: "school-admin", school })}
                        >
                          Manage school administrator
                        </button>
                      )}
                      <Link
                        className={secondary}
                        href={href("students", { school: school.id })}
                      >
                        View {schoolStudents.length} students
                      </Link>
                      <button
                        className={primary}
                        disabled={
                          school.status !== "Active" ||
                          !schoolStudents.some(
                            (person) => person.status === "Active",
                          )
                        }
                        onClick={() => open({ kind: "assign", school })}
                      >
                        Assign school courses
                      </button>
                    </div>
                  </section>
                  <section className={panel + " space-y-3"}>
                    <h2 className={heading}>Course assignments and access</h2>
                    <p className={caption}>
                      {schoolAssignments.filter(isCompleted).length} completed ·{" "}
                      {
                        schoolAssignments.filter(
                          (row) => row.certificate === "Issued",
                        ).length
                      }{" "}
                      issued certificates ·{" "}
                      {
                        schoolAssignments.filter(
                          (row) => validity(row.expires, today) === "Expired",
                        ).length
                      }{" "}
                      expired enrolments
                    </p>
                    {schoolAssignments.length ? (
                      <ul className="grid gap-2 md:grid-cols-2">
                        {schoolAssignments.map((row) => (
                          <li
                            key={row.id}
                            className="rounded-xl border border-brand-primary/12 p-3"
                          >
                            <Link
                              className="mb-2 inline-block text-sm font-semibold underline underline-offset-2"
                              href={href("students", {
                                student: row.studentId,
                              })}
                            >
                              {
                                schoolStudents.find(
                                  (person) => person.id === row.studentId,
                                )?.name
                              }
                            </Link>
                            <AssignmentSummary row={row} today={today} />
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className={caption}>No course assignments yet.</p>
                    )}
                  </section>
                </>
              ) : (
                <Empty>
                  This school record is unavailable in the current preview.
                </Empty>
              )}
            </>
          )}
          {view === "school-access" && restricted && (
            <section className={panel}>
              <h2 className={heading}>One administrator per school</h2>
              {records.schools.length ? (
                <ul className="mt-3 divide-y divide-brand-primary/10">
                  {records.schools.map((item) => (
                    <li
                      key={item.id}
                      className="flex flex-wrap items-center justify-between gap-2 py-3"
                    >
                      <div>
                        <p className="font-semibold">{item.name}</p>
                        <p className={caption}>
                          {item.administrator} · {item.status}
                        </p>
                      </div>
                      <button
                        className={secondary}
                        onClick={() =>
                          open({ kind: "school-admin", school: item })
                        }
                      >
                        Manage access
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className={caption}>
                  Create a school to review administrator access.
                </p>
              )}
            </section>
          )}
          {view === "onboarding" && (
            <Onboarding
              records={records}
              importRows={(rows) => {
                if (
                  rows.some(
                    (row) =>
                      row.errors.length ||
                      !row.courseIds.length ||
                      studentExists(records.students, row) ||
                      !records.schools.some(
                        (item) =>
                          item.id === row.schoolId && item.status === "Active",
                      ),
                  )
                )
                  return [];
                const added = rows.map((row): Student => {
                  const id = crypto.randomUUID();
                  return {
                    id,
                    schoolId: row.schoolId,
                    name: row.name,
                    grade: row.grade,
                    section: row.section,
                    roll: row.roll,
                    status: "Active",
                    username: "sample-" + id.slice(0, 12),
                  };
                });
                setRecords({
                  ...records,
                  students: [...records.students, ...added],
                  assignments: rows.reduce(
                    (assignments, row, index) =>
                      appendAssignments(
                        { ...records, assignments },
                        [added[index]],
                        row.courseIds,
                        today,
                      ),
                    records.assignments,
                  ),
                });
                return added;
              }}
            />
          )}
          {view === "courses" && (
            <CourseStudio
              key={params.get("course") ?? ""}
              recordId={params.get("course") ?? ""}
              data={studio}
              role={role}
              href={href}
              update={(course) => {
                if (studio.some((item) => item.id === course.id)) {
                  setStudio((previous) =>
                    previous.map((item) =>
                      item.id === course.id ? course : item,
                    ),
                  );
                } else {
                  setStudio((previous) => [...previous, course]);
                  router.push(href("courses", { course: course.id }));
                }
              }}
              learning={learning}
              saveLearning={(key, record) =>
                setLearning((previous) => ({ ...previous, [key]: record }))
              }
            />
          )}
          {view === "certificates" && (
            <Certificates
              records={records}
              role={role}
              today={today}
              changes={certificateChanges}
              save={(key, change) =>
                setCertificateChanges((previous) => ({
                  ...previous,
                  [key]: change,
                }))
              }
            />
          )}
          {view === "enrolments" && (
            <>
              <button
                className={primary}
                onClick={() => open({ kind: "assign" })}
              >
                Assign courses in bulk
              </button>
              <EnrolmentDirectory
                key={params.toString()}
                records={records}
                today={today}
                href={href}
                renew={(row) => open({ kind: "renew", row })}
                initial={{
                  course: params.get("course") ?? "",
                  access: params.get("access") ?? "",
                  certificate: params.get("certificate") ?? "",
                }}
              />
            </>
          )}
        </div>
      </div>
      {action && (
        <Actions
          action={action}
          records={records}
          today={today}
          role={role}
          close={() => setAction(undefined)}
          notify={notify}
          saveStudent={(updated) => {
            setRecords({
              ...records,
              students: [
                ...records.students.filter((item) => item.id !== updated.id),
                updated,
              ],
            });
            notify("Student record updated in preview.");
          }}
          saveSchool={(updated) => {
            setRecords({
              ...records,
              schools: [
                ...records.schools.filter((item) => item.id !== updated.id),
                updated,
              ],
            });
            notify("School record updated in preview.");
          }}
          assign={(students, courseIds) => {
            setRecords({
              ...records,
              assignments: appendAssignments(
                records,
                students,
                courseIds,
                today,
              ),
            });
            notify("Course assignments added in preview.");
          }}
          renew={(row) => {
            setRecords({
              ...records,
              assignments: records.assignments.map((item) =>
                item.id === row.id ? renewAssignment(item, today) : item,
              ),
            });
            notify("Access renewed in preview.");
          }}
        />
      )}
    </div>
  );
}
