import Link from "next/link";
import { useState } from "react";
import {
  ArrowUpRight,
  Award,
  CalendarClock,
  ClipboardList,
  School as SchoolIcon,
  Users,
} from "lucide-react";
import {
  enrolmentCompletion,
  isCompleted,
  validity,
} from "../school-admin/records";
import { courses } from "./fixtures";
import type { Assignment, Records, School, Student } from "./model";
import {
  caption,
  control,
  Empty,
  Field,
  heading,
  panel,
  prettyDate,
  secondary,
  Select,
} from "./ui";

export type Destination = (
  view: string,
  extras?: Record<string, string>,
) => string;
export const courseOptions = courses.map(
  (course) => [course.id, course.title] as const,
);
const statuses = ["Active", "Suspended", "Archived"];
const textMatch = (term: string, ...values: (string | undefined)[]) =>
  values.some((value) =>
    value?.toLowerCase().includes(term.trim().toLowerCase()),
  );

export function Dashboard({
  records,
  today,
  href,
}: {
  records: Records;
  today: string;
  href: Destination;
}) {
  const { students, schools, assignments } = records;
  const completed = assignments.filter(isCompleted).length;
  const time = new Date(today);
  const months = Array.from({ length: 6 }, (_, index) => {
    const start = new Date(
      Date.UTC(time.getUTCFullYear(), time.getUTCMonth() - 5 + index),
    );
    return {
      label: start.toLocaleDateString("en-IN", {
        month: "short",
        year: "2-digit",
        timeZone: "UTC",
      }),
      count: assignments.filter((row) =>
        row.activation.startsWith(start.toISOString().slice(0, 7)),
      ).length,
    };
  });
  const max = Math.max(1, ...months.map((month) => month.count));
  const stats = [
    ["Students", students.length, Users],
    ["Schools", schools.length, SchoolIcon],
    ["Enrolments", assignments.length, ClipboardList],
    [
      "Course completion",
      (assignments.length
        ? Math.round((completed / assignments.length) * 100)
        : 0) + "%",
      ClipboardList,
    ],
    [
      "Issued certificates",
      assignments.filter((row) => row.certificate === "Issued").length,
      Award,
    ],
  ] as const;
  return (
    <>
      <div className="grid grid-cols-2 gap-2 sm:gap-3 xl:grid-cols-5">
        {stats.map(([label, number, Icon]) => (
          <section key={label} className={panel}>
            <Icon size={20} aria-hidden className="mb-2 text-brand-primary" />
            <p className="text-2xl font-bold">{number}</p>
            <h2 className={caption}>{label}</h2>
          </section>
        ))}
      </div>
      <div className="grid gap-4 xl:grid-cols-[3fr_2fr]">
        <section className={panel}>
          <h2 className={heading}>Enrolment trends</h2>
          <p className={caption}>New activations over the last six months</p>
          <ul className="mt-4 space-y-3">
            {months.map((month) => (
              <li
                key={month.label}
                className="grid grid-cols-[3.75rem_minmax(0,1fr)_1.5rem] items-center gap-2 text-sm"
              >
                <span>{month.label}</span>
                <span
                  className="h-2 overflow-hidden rounded-full bg-brand-primary-light"
                  aria-hidden
                >
                  <span
                    className="block h-full rounded-full bg-[#36745d]"
                    style={{ width: (month.count / max) * 100 + "%" }}
                  />
                </span>
                <span className="text-right font-semibold">{month.count}</span>
              </li>
            ))}
          </ul>
        </section>
        <section className={panel}>
          <h2 className={heading}>Needs attention</h2>
          <ul className="mt-3 divide-y divide-brand-primary/10 text-sm">
            {[
              [
                "Expiring in 30 days",
                assignments.filter(
                  (row) => validity(row.expires, today) === "Expiring soon",
                ).length,
                href("enrolments", { access: "Expiring soon" }),
              ],
              [
                "Expired enrolments",
                assignments.filter(
                  (row) => validity(row.expires, today) === "Expired",
                ).length,
                href("enrolments", { access: "Expired" }),
              ],
              [
                "Suspended student accounts",
                students.filter((row) => row.status === "Suspended").length,
                href("students", { status: "Suspended" }),
              ],
              [
                "Eligible for a certificate",
                assignments.filter((row) => row.certificate === "Eligible")
                  .length,
                href("enrolments", { certificate: "Eligible" }),
              ],
            ].map(([label, amount, url]) => (
              <li key={label}>
                <Link
                  href={String(url)}
                  className="flex min-h-12 items-center justify-between gap-2 hover:underline"
                >
                  <span>{label}</span>
                  <span className="flex items-center gap-2 font-bold">
                    {amount}
                    <ArrowUpRight size={15} aria-hidden />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
      <section className={panel}>
        <h2 className={heading}>Course completion</h2>
        <p className={caption}>
          {completed} of {assignments.length} enrolments have met the learning
          requirements.
        </p>
        {!assignments.length && (
          <p className={caption + " mt-2"}>
            Course statistics appear after the first assignment.
          </p>
        )}
        {assignments.length > 0 && (
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {courses.map((course) => {
              const rows = assignments.filter(
                (row) => row.courseId === course.id,
              );
              return (
                rows.length > 0 && (
                  <li key={course.id}>
                    <Link
                      href={href("enrolments", { course: course.id })}
                      className="flex min-h-11 items-center justify-between gap-3 rounded-lg bg-brand-primary-light/55 px-3 text-sm hover:underline"
                    >
                      <span>{course.title}</span>
                      <span className="shrink-0 font-semibold">
                        {rows.filter(isCompleted).length} / {rows.length}
                      </span>
                    </Link>
                  </li>
                )
              );
            })}
          </ul>
        )}
      </section>
    </>
  );
}

export function StudentDirectory({
  records,
  href,
  initialSchool,
  initialStatus,
}: {
  records: Records;
  href: Destination;
  initialSchool: string;
  initialStatus: string;
}) {
  const [term, search] = useState("");
  const [account, setAccount] = useState(initialSchool ? "School" : "");
  const [schoolId, setSchool] = useState(initialSchool);
  const [grade, setGrade] = useState("");
  const [status, setStatus] = useState(initialStatus);
  const [course, setCourse] = useState("");
  const [sort, setSort] = useState("Name A–Z");
  const grades = [
    ...new Set(
      records.students
        .filter((student) => !schoolId || student.schoolId === schoolId)
        .map((student) => student.grade)
        .filter(Boolean),
    ),
  ].sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
  const filtered = records.students
    .filter(
      (student) =>
        (!account || Boolean(student.schoolId) === (account === "School")) &&
        (!schoolId || student.schoolId === schoolId) &&
        (!grade || grade === student.grade) &&
        (!status || student.status === status) &&
        textMatch(term, student.name, student.username, student.roll) &&
        (!course ||
          records.assignments.some(
            (row) => row.studentId === student.id && row.courseId === course,
          )),
    )
    .sort(
      (a, b) => (sort === "Name Z–A" ? -1 : 1) * a.name.localeCompare(b.name),
    );
  return (
    <>
      <section
        className={panel + " grid gap-3 sm:grid-cols-2 xl:grid-cols-4"}
        aria-label="Student filters"
      >
        <Field label="Search students">
          <input
            className={control}
            type="search"
            value={term}
            onChange={(event) => search(event.target.value)}
            placeholder="Name, username or roll number"
          />
        </Field>
        <Select
          label="Account type"
          value={account}
          onChange={(value) => {
            setAccount(value);
            setSchool("");
            setGrade("");
          }}
          options={["Personal", "School"]}
          all="All account types"
        />
        {account !== "Personal" && (
          <>
            <Select
              label="School"
              value={schoolId}
              onChange={(value) => {
                setSchool(value);
                setGrade("");
              }}
              options={records.schools.map((school) => [
                school.id,
                school.name,
              ])}
              all="All schools"
            />
            <Select
              label="Class"
              value={grade}
              onChange={setGrade}
              options={grades}
              all="All classes"
            />
          </>
        )}
        <Select
          label="Course"
          value={course}
          onChange={setCourse}
          options={courseOptions}
          all="All courses"
        />
        <Select
          label="Account status"
          value={status}
          onChange={setStatus}
          options={statuses}
          all="All statuses"
        />
        <Select
          label="Sort students"
          value={sort}
          onChange={setSort}
          options={["Name A–Z", "Name Z–A"]}
        />
        <button
          className={secondary + " self-end"}
          onClick={() => {
            search("");
            setAccount("");
            setSchool("");
            setGrade("");
            setStatus("");
            setCourse("");
            setSort("Name A–Z");
          }}
        >
          Clear filters
        </button>
      </section>
      <p className={caption} role="status">
        {filtered.length} {filtered.length === 1 ? "student" : "students"}
      </p>
      {filtered.length ? (
        <ul className="grid gap-2">
          {filtered.map((student) => (
            <li key={student.id}>
              <Link
                className={
                  panel +
                  " grid items-center gap-2 hover:border-brand-primary/45 sm:grid-cols-[2fr_2fr_1fr_auto]"
                }
                href={href("students", { student: student.id })}
              >
                <div className="min-w-0">
                  <span className="break-words font-semibold">
                    {student.name}
                  </span>
                  <p className={caption + " break-all"}>{student.username}</p>
                </div>
                <p className={caption}>
                  {student.schoolId
                    ? records.schools.find(
                        (school) => school.id === student.schoolId,
                      )?.name +
                      " · Class " +
                      student.grade +
                      student.section
                    : "Personal account"}
                </p>
                <span className="text-sm font-semibold">{student.status}</span>
                <span className="inline-flex items-center gap-2 text-sm font-semibold">
                  View record <ArrowUpRight size={16} aria-hidden />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <Empty>No students match these filters.</Empty>
      )}
    </>
  );
}

export function SchoolDirectory({
  schools,
  records,
  href,
}: {
  schools: School[];
  records: Records;
  href: Destination;
}) {
  const [query, search] = useState("");
  const matching = schools
    .filter((school) =>
      textMatch(query, school.name, school.id, school.coordinator),
    )
    .sort((a, b) => a.name.localeCompare(b.name));
  return (
    <>
      <div className={panel}>
        <Field label="Search schools">
          <input
            className={control}
            type="search"
            value={query}
            onChange={(event) => search(event.target.value)}
            placeholder="School name, ID or coordinator"
          />
        </Field>
      </div>
      {matching.length ? (
        <ul className="grid gap-3 lg:grid-cols-2">
          {matching.map((school) => (
            <li key={school.id}>
              <Link
                href={href("schools", { school: school.id })}
                className={
                  panel + " block h-full hover:border-brand-primary/45"
                }
              >
                <span className={caption}>
                  {school.id.toUpperCase()} · {school.status}
                </span>
                <h2 className={heading + " mt-1 break-words"}>{school.name}</h2>
                <p className={caption + " mt-2"}>
                  {school.coordinator} ·{" "}
                  {
                    records.students.filter(
                      (student) => student.schoolId === school.id,
                    ).length
                  }{" "}
                  students
                </p>
                <span className="mt-3 inline-flex items-center gap-2 text-sm font-semibold">
                  View school <ArrowUpRight size={16} aria-hidden />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <Empty>No schools match this search.</Empty>
      )}
    </>
  );
}

export function AssignmentSummary({
  row,
  today,
}: {
  row: Assignment;
  today: string;
}) {
  return (
    <div className="min-w-0 space-y-1 text-sm">
      <p className="font-semibold">{row.course}</p>
      <p className={caption}>
        {enrolmentCompletion(row)} · {row.progress}% lesson progress ·
        Certificate {row.certificate.toLowerCase()}
      </p>
      <p className={caption + " flex items-center gap-1"}>
        <CalendarClock size={15} aria-hidden /> {prettyDate(row.expires)} ·{" "}
        {validity(row.expires, today)}
      </p>
      {row.certificateId && <p className={caption}>{row.certificateId}</p>}
    </div>
  );
}

export function EnrolmentDirectory({
  records,
  today,
  href,
  initial,
  renew,
}: {
  records: Records;
  today: string;
  href: Destination;
  initial: { course: string; access: string; certificate: string };
  renew: (row: Assignment) => void;
}) {
  const [query, search] = useState("");
  const [course, setCourse] = useState(initial.course);
  const [source, setSource] = useState("");
  const [status, setStatus] = useState(initial.access);
  const [certificate, setCertificate] = useState(initial.certificate);
  const [completion, setCompletion] = useState("");
  const results = records.assignments
    .flatMap((row) => {
      const student = records.students.find(
        (item) => item.id === row.studentId,
      );
      if (
        !student ||
        !textMatch(query, student.name, student.username, row.course, row.order)
      )
        return [];
      if (
        (course && row.courseId !== course) ||
        (source && row.source !== source) ||
        (status && validity(row.expires, today) !== status) ||
        (certificate && row.certificate !== certificate) ||
        (completion && enrolmentCompletion(row) !== completion)
      )
        return [];
      return [{ row, student }];
    })
    .sort((a, b) => a.row.expires.localeCompare(b.row.expires));
  return (
    <>
      <section
        className={panel + " grid gap-3 sm:grid-cols-2 xl:grid-cols-4"}
        aria-label="Enrolment filters"
      >
        <Field label="Search enrolments">
          <input
            className={control}
            type="search"
            value={query}
            onChange={(event) => search(event.target.value)}
            placeholder="Student, course or order reference"
          />
        </Field>
        <Select
          label="Course"
          value={course}
          onChange={setCourse}
          options={courseOptions}
          all="All courses"
        />
        <Select
          label="Enrolment source"
          value={source}
          onChange={setSource}
          options={[
            "Personal purchase",
            "School assignment",
            "Authorised manual",
          ]}
          all="All sources"
        />
        <Select
          label="Access validity"
          value={status}
          onChange={setStatus}
          options={["Active", "Expiring soon", "Expired"]}
          all="All access states"
        />
        <Select
          label="Completion"
          value={completion}
          onChange={setCompletion}
          options={["Completed", "In progress", "Not started"]}
          all="All completion states"
        />
        <Select
          label="Certificate status"
          value={certificate}
          onChange={setCertificate}
          options={["Issued", "Eligible", "Not eligible"]}
          all="All certificate states"
        />
        <button
          className={secondary + " self-end"}
          onClick={() => {
            search("");
            setCourse("");
            setSource("");
            setStatus("");
            setCertificate("");
            setCompletion("");
          }}
        >
          Clear filters
        </button>
      </section>
      <p className={caption} role="status">
        {results.length} {results.length === 1 ? "enrolment" : "enrolments"} ·
        Earliest expiry first
      </p>
      {results.length ? (
        <ul className="space-y-2">
          {results.map(({ row, student }) => (
            <li
              className={panel + " grid gap-3 lg:grid-cols-[1.7fr_1.3fr_auto]"}
              key={row.id}
            >
              <div>
                <Link
                  href={href("students", { student: student.id })}
                  className="mb-2 inline-block text-sm font-semibold underline underline-offset-2"
                >
                  {student.name}
                </Link>
                <AssignmentSummary row={row} today={today} />
              </div>
              <div className={caption + " space-y-1"}>
                <p>{row.source}</p>
                <p>Activated {prettyDate(row.activation)}</p>
                {row.order && <p>{row.order}</p>}
                {row.lastRenewal === today && <p>Renewed in preview today</p>}
              </div>
              <button
                className={secondary + " self-center justify-self-start"}
                disabled={
                  student.status !== "Active" ||
                  row.lastRenewal === today ||
                  Boolean(
                    student.schoolId &&
                      records.schools.find(
                        (school) => school.id === student.schoolId,
                      )?.status !== "Active",
                  )
                }
                onClick={() => renew(row)}
              >
                Renew Access
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <Empty>No enrolments match these filters.</Empty>
      )}
    </>
  );
}
