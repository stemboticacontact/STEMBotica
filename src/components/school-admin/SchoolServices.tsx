"use client";

import { actionStyles, formControl } from "@/lib/siteStyles";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Download } from "lucide-react";
import { siteConfig } from "@/data/site";
import { supportLink } from "@/lib/support";
import { writeSchoolDraft } from "@/lib/school-support-draft";
import { certificateArtwork, downloadCertificatePages } from "../student/certificate-template";
import { renewalExpiry } from "../student/renewal";
import { Modal } from "../ui/Modal";
import { csvDocument } from "./csv";
import { registrationWorkbook } from "./registration-workbook";
import { enrolmentCompletion, isCompleted, validity, type Enrolment, type Learner } from "./records";

const panel = "rounded-2xl border border-brand-primary/15 bg-white p-4 shadow-sm sm:p-5";
const action =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 text-sm font-semibold disabled:opacity-50 " + actionStyles.solid;
const control =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-brand-primary/20 px-3 text-sm font-semibold hover:bg-brand-primary-light";
const input = formControl + " w-full";
const format = new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeZone: "UTC" });
const date = (value: string) => format.format(new Date(value));
export type SchoolInfo = { id: string; name: string; administrator: string; coordinator: string };
type Row = { learner: Learner; row: Enrolment; key: string };
type Mode = "reports" | "certificates" | "access";
type Report = "Student-wise" | "Class-wise" | "Course-wise" | "Certificate";

function downloadFile(filename: string, file: Blob) {
  const url = URL.createObjectURL(file);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function downloadCsv(filename: string, rows: (string | number)[][]) {
  downloadFile(filename, new Blob([csvDocument(rows)], { type: "text/csv;charset=utf-8" }));
}
export function SchoolRequest({
  title,
  school,
  description,
  close,
  children,
}: {
  title: string;
  school: SchoolInfo;
  description?: string;
  close: () => void;
  children?: React.ReactNode;
}) {
  const router = useRouter();
  const [message, edit] = useState(
    "Hello STEMBotica,\n\nI am requesting " +
      title.toLowerCase().replace(/^request /, "") +
      " for " +
      school.name +
      " (" +
      school.id.toUpperCase() +
      "). " +
      (description ?? "") +
      "\nPlease advise how to share any student references securely.",
  );
  const [error, setError] = useState("");
  return (
    <Modal label={title} close={close}>
      <div className="space-y-3">
        <p className="text-sm text-slate-600">
          Review the draft before opening Contact and Support. Keep names, usernames and passwords out of the
          message.
        </p>
        {children}
        <label className="grid gap-1 text-sm font-semibold">
          Request draft
          <textarea
            value={message}
            onChange={(event) => edit(event.target.value)}
            className={input + " min-h-36 py-2"}
            maxLength={1000}
          />
        </label>
        {error && (
          <p role="alert" className="text-sm text-red-800">
            {error}
          </p>
        )}
        <button
          className={action}
          disabled={!message.trim()}
          onClick={() => {
            if (!writeSchoolDraft(message)) {
              setError("Draft storage is unavailable. Copy your text and open Contact and Support.");
              return;
            }
            router.push(
              supportLink("student", undefined, "account").replace("#enquiry", "&draft=school#enquiry"),
            );
          }}
        >
          Open Contact Draft
          <ArrowRight size={16} aria-hidden />
        </button>
        <Link className={control + " ml-2"} href={supportLink("student", undefined, "account")}>
          Open Contact
        </Link>
      </div>
    </Modal>
  );
}

export function SchoolAccount({
  school,
  supportOnly = false,
}: {
  school: SchoolInfo;
  supportOnly?: boolean;
}) {
  const [request, setRequest] = useState("");
  const [error, setError] = useState("");
  async function template() {
    try {
      const content = await registrationWorkbook(school.id);
      downloadFile(
        "STEMBotica-student-registration.xlsx",
        new Blob([new Uint8Array(content)], {
          type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        }),
      );
      setError("");
    } catch {
      setError("The template could not be prepared. Try again.");
    }
  }
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      {!supportOnly && (
        <section className={panel + " space-y-3"}>
          <h2 className="text-lg font-semibold">School profile</h2>
          <dl className="grid gap-3 text-sm sm:grid-cols-2">
            {Object.entries({
              "School name": school.name,
              "School ID": school.id.toUpperCase(),
              Coordinator: school.coordinator,
              "Coordinator email": school.id + "-coordinator@example.invalid",
              "Administrator username": school.administrator,
            }).map(([label, value]) => (
              <div className="min-w-0" key={label}>
                <dt className="text-slate-600">{label}</dt>
                <dd className="break-words font-semibold">{value}</dd>
              </div>
            ))}
          </dl>
          <button className={control} onClick={() => setRequest("Change Password")}>
            Change Password
          </button>
        </section>
      )}
      <section className={panel + " space-y-3"}>
        <h2 className="text-lg font-semibold">School support</h2>
        <a
          className="inline-flex min-h-11 items-center text-sm font-semibold underline"
          href={"mailto:" + siteConfig.contact.email}
        >
          {siteConfig.contact.email}
        </a>
        <div className="flex flex-wrap gap-2">
          {["Request Profile Correction", "Request Student Password Reset", "Renewal Assistance"].map(
            (label) => (
              <button className={control} key={label} onClick={() => setRequest(label)}>
                {label}
              </button>
            ),
          )}
        </div>
      </section>
      <section className={panel + " space-y-3 lg:col-span-2"}>
        <h2 className="text-lg font-semibold">Student onboarding</h2>
        <p className="text-sm text-slate-700">
          Open the registration template in Excel. Add one student per row and list requested courses
          separated by semicolons. Email the completed sheet to STEMBotica using your school’s approved secure
          process. STEMBotica creates accounts and assigns courses after review.
        </p>
        {error && (
          <p role="alert" className="text-sm text-red-800">
            {error}
          </p>
        )}
        <button className={action} onClick={() => void template()}>
          <Download size={17} aria-hidden />
          Download Excel Template
        </button>
        <button className={control + " ml-2"} onClick={() => setRequest("Student Onboarding")}>
          Ask About Onboarding
        </button>
      </section>
      {request && <SchoolRequest title={request} school={school} close={() => setRequest("")} />}
    </div>
  );
}

export function SchoolRecords({
  mode,
  roster,
  school,
  today,
  studentHref,
}: {
  mode: Mode;
  roster: Learner[];
  school: SchoolInfo;
  today: string;
  studentHref: (id: string) => string;
}) {
  const [report, setReport] = useState<Report>("Student-wise");
  const [search, setSearch] = useState("");
  const [grade, setGrade] = useState("");
  const [section, setSection] = useState("");
  const [course, setCourse] = useState("");
  const [status, setStatus] = useState("");
  const [sort, setSort] = useState("name");
  const [selected, setSelected] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const [request, setRequest] = useState<Row[]>([]);
  const entries = roster.flatMap((learner) =>
    learner.enrolments.map((row) => ({ learner, row, key: learner.id + "|" + row.course })),
  );
  const choices = (values: string[]) => Array.from(new Set(values)).sort();
  const term = search.trim().toLowerCase();
  const matchesStudent = (learner: Learner) =>
    (!grade || grade === learner.grade) &&
    (!section || section === learner.section) &&
    (!term ||
      [learner.name, learner.username, learner.roll].some((value) => value?.toLowerCase().includes(term)));
  const rows = entries
    .filter(
      ({ learner, row }) =>
        matchesStudent(learner) &&
        (!course || course === row.course) &&
        (mode !== "certificates" || row.certificate === "Issued") &&
        (!status ||
          (mode === "access"
            ? validity(row.expires, today)
            : mode === "certificates" || report === "Certificate"
              ? row.certificate
              : enrolmentCompletion(row)) === status),
    )
    .sort((a, b) =>
      sort === "expiry"
        ? a.row.expires.localeCompare(b.row.expires)
        : sort === "progress"
          ? b.row.progress - a.row.progress
          : a.learner.name.localeCompare(b.learner.name),
    );
  const sortedStudents = roster
    .filter(
      (learner) =>
        matchesStudent(learner) &&
        ((!course && !status) || rows.some(({ learner: item }) => item.id === learner.id)),
    )
    .sort((a, b) => a.name.localeCompare(b.name));
  const active = rows.filter((item) => selected.includes(item.key));
  const groups = new Map<string, Row[]>();
  if (mode === "reports" && (report === "Class-wise" || report === "Course-wise")) {
    for (const item of rows) {
      const label =
        report === "Class-wise" ? "Class " + item.learner.grade + item.learner.section : item.row.course;
      const group = groups.get(label) ?? [];
      group.push(item);
      groups.set(label, group);
    }
    if (report === "Class-wise" && !course && !status)
      for (const learner of sortedStudents) {
        const label = "Class " + learner.grade + learner.section;
        if (!groups.has(label)) groups.set(label, []);
      }
  }
  const groupStats = (label: string, items: Row[]) => {
    const students =
      report === "Class-wise" && !course && !status
        ? sortedStudents.filter((item) => "Class " + item.grade + item.section === label).length
        : new Set(items.map((item) => item.learner.id)).size;
    const completed = items.filter((item) => isCompleted(item.row)).length;
    return { students, completed, rate: items.length ? Math.round((completed * 100) / items.length) : 0 };
  };

  function exportReport() {
    if (report === "Class-wise" || report === "Course-wise") {
      downloadCsv("STEMBotica-" + report.toLowerCase() + "-report.csv", [
        [
          report === "Class-wise" ? "Class and section" : "Course",
          "Students",
          "Enrolments",
          "Completed",
          "Completion rate (%)",
          "Issued certificates",
        ],
        ...[...groups].map(([name, items]) => {
          const summary = groupStats(name, items);
          return [
            name,
            summary.students,
            items.length,
            summary.completed,
            summary.rate,
            items.filter((item) => item.row.certificate === "Issued").length,
          ];
        }),
      ]);
      return;
    }
    const records =
      report === "Student-wise" && !course && !status
        ? [
            ...rows,
            ...sortedStudents
              .filter((learner) => !learner.enrolments.length)
              .map((learner) => ({ learner, row: undefined })),
          ]
        : rows;
    downloadCsv("STEMBotica-" + report.toLowerCase() + "-report.csv", [
      [
        "Student",
        "Username",
        "Class",
        "Section",
        "Course",
        "Lesson progress (%)",
        "Completion",
        "Final assessment (%)",
        "Certificate",
        "Certificate ID",
        "Completed on",
        "Expiry",
      ],
      ...records.map(({ learner, row }) => [
        learner.name,
        learner.username,
        learner.grade,
        learner.section,
        row?.course ?? "",
        row?.progress ?? "",
        row ? enrolmentCompletion(row) : "Unassigned",
        row?.assessment ?? "",
        row?.certificate ?? "",
        row?.certificate === "Issued" ? certificateId(learner, row) : "",
        row?.academic?.completedOn ?? "",
        row?.expires ?? "",
      ]),
    ]);
  }
  async function pdf(items: Row[]) {
    setBusy(true);
    setNotice("");
    try {
      const art = await Promise.all(
        items.map(({ learner, row }) =>
          certificateArtwork({
            id: certificateId(learner, row),
            student: learner.name,
            course: row.course,
            date: date(row.academic?.completedOn ?? today),
          }),
        ),
      );
      await downloadCertificatePages(
        art,
        items.length === 1
          ? certificateId(items[0].learner, items[0].row) + "-sample.pdf"
          : "STEMBotica-school-certificate-samples.pdf",
      );
    } catch {
      setNotice("The sample PDF could not be created. Try again.");
    } finally {
      setBusy(false);
    }
  }
  function certificateId(learner: Learner, row: Enrolment) {
    return (
      "SB-DEMO-" +
      learner.id.toUpperCase() +
      "-" +
      row.course
        .replace(/[^A-Za-z0-9]+/g, "-")
        .toUpperCase()
        .slice(0, 28)
        .replace(/-$/, "")
    );
  }
  function select(key: string) {
    setSelected((previous) =>
      previous.includes(key) ? previous.filter((value) => value !== key) : [...previous, key],
    );
  }
  const statuses =
    mode === "access"
      ? ["Active", "Expiring soon", "Expired"]
      : report === "Certificate"
        ? ["Not eligible", "Eligible", "Issued"]
        : ["Not started", "In progress", "Completed"];
  const selects = [
    ["Class", grade, setGrade, choices(roster.map((item) => item.grade))],
    ["Section", section, setSection, choices(roster.map((item) => item.section))],
    ["Course", course, setCourse, choices(entries.map((item) => item.row.course))],
    ...(mode !== "certificates" ? [["Status", status, setStatus, statuses] as const] : []),
    ["Sort by", sort, setSort, ["name", "expiry", "progress"]],
  ] as const;
  return (
    <div className="space-y-4">
      <section className={panel + " space-y-3"}>
        {mode === "reports" && (
          <label className="grid max-w-xs gap-1 text-sm font-semibold">
            Report type
            <select
              className={input}
              value={report}
              onChange={(event) => {
                setReport(event.target.value as Report);
                setStatus("");
              }}
            >
              {(["Student-wise", "Class-wise", "Course-wise", "Certificate"] as const).map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>
        )}
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          <label className="grid gap-1 text-sm font-semibold">
            Search students
            <input
              className={input}
              type="search"
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setSelected([]);
              }}
              placeholder="Name, username or roll number"
            />
          </label>
          {selects.map(([label, value, setter, options]) => (
            <div key={label} className="grid gap-1">
              <label className="text-sm font-semibold" htmlFor={"service-" + label.replaceAll(" ", "-")}>
                {label}
              </label>
              <select
                id={"service-" + label.replaceAll(" ", "-")}
                className={input}
                value={value}
                onChange={(event) => {
                  setter(event.target.value);
                  setSelected([]);
                }}
              >
                {label !== "Sort by" && <option value="">All</option>}
                {options.map((option) => (
                  <option key={option} value={option}>
                    {label === "Sort by"
                      ? {
                          name: "Student name",
                          expiry: "Earliest expiry",
                          progress: "Highest lesson progress",
                        }[option]
                      : option}
                  </option>
                ))}
              </select>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-brand-primary/10 pt-3">
          <p className="text-sm text-slate-600" role="status">
            {rows.length} {mode === "certificates" ? "issued certificates" : "enrolments"} ·{" "}
            {new Set(rows.map((item) => item.learner.id)).size} students with matching enrolments
          </p>
          {mode === "reports" && (
            <button
              className={action}
              disabled={!rows.length && !(report === "Student-wise" && sortedStudents.length) && !groups.size}
              onClick={exportReport}
            >
              <Download size={16} aria-hidden />
              Export CSV for Excel
            </button>
          )}
          {mode === "certificates" && (
            <button className={action} disabled={!active.length || busy} onClick={() => void pdf(active)}>
              Download Selected ({active.length})
            </button>
          )}
          {mode === "access" && (
            <button className={action} disabled={!active.length} onClick={() => setRequest(active)}>
              Request Selected Renewals ({active.length})
            </button>
          )}
        </div>
        {mode === "access" && (
          <p className="text-sm text-slate-600">
            Renewals extend the later of the expiry or renewal date by 12 months. STEMBotica manages pricing,
            bulk discounts and payment arrangements. Academic records stay with each enrolment.
          </p>
        )}
      </section>
      {groups.size > 0 ? (
        <div className="grid gap-3 xl:grid-cols-2">
          {[...groups].map(([label, items]) => {
            const summary = groupStats(label, items);
            const learners =
              report === "Class-wise" && !course && !status
                ? sortedStudents.filter((item) => "Class " + item.grade + item.section === label)
                : Array.from(new Map(items.map((item) => [item.learner.id, item.learner])).values());
            return (
              <article className={panel + " space-y-2"} key={label}>
                <h2 className="font-semibold">{label}</h2>
                <p className="text-sm text-slate-700">
                  {summary.students} students · {summary.completed} of {items.length} enrolments complete (
                  {summary.rate}%)
                </p>
                <details>
                  <summary className="min-h-11 cursor-pointer content-center text-sm font-semibold">
                    Student records
                  </summary>
                  <div className="flex flex-wrap gap-x-4">
                    {learners.map((learner) => (
                      <Link
                        className="min-h-11 content-center text-sm underline"
                        key={learner.id}
                        href={studentHref(learner.id)}
                      >
                        {learner.name}
                      </Link>
                    ))}
                  </div>
                </details>
              </article>
            );
          })}
        </div>
      ) : (
        <>
          {rows.length > 0 && (
            <ul className="divide-y divide-brand-primary/10 rounded-2xl border border-brand-primary/15 bg-white">
              {rows.map((item) => {
                const { learner, row, key } = item;
                return (
                  <li key={key} className="flex flex-wrap items-start justify-between gap-3 p-4">
                    <div className="min-w-0 flex-1">
                      {mode !== "reports" && (
                        <label className="mb-1 flex min-h-11 items-center gap-2 text-sm">
                          <input
                            type="checkbox"
                            className="size-4 accent-[#183d35]"
                            checked={selected.includes(key)}
                            onChange={() => select(key)}
                          />
                          Select {learner.name} · {row.course}
                        </label>
                      )}
                      <Link
                        className="inline-flex min-h-11 items-center font-semibold underline-offset-4 hover:underline"
                        href={studentHref(learner.id)}
                      >
                        {learner.name}
                      </Link>
                      <p className="text-sm font-medium">
                        {row.course} · Class {learner.grade}
                        {learner.section}
                      </p>
                      <p className="mt-1 text-sm text-slate-600">
                        {mode === "access"
                          ? validity(row.expires, today) + " · Access until " + date(row.expires)
                          : mode === "certificates"
                            ? "Issued · " +
                              date(row.academic?.completedOn ?? today) +
                              " · " +
                              certificateId(learner, row)
                            : row.progress +
                              "% of lessons · " +
                              enrolmentCompletion(row) +
                              " · Certificate " +
                              row.certificate.toLowerCase()}
                      </p>
                    </div>
                    {mode === "certificates" && (
                      <button disabled={busy} className={control} onClick={() => void pdf([item])}>
                        <Download size={15} aria-hidden />
                        Download PDF
                      </button>
                    )}
                    {mode === "access" && (
                      <button className={control} onClick={() => setRequest([item])}>
                        Request Renewal
                      </button>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
          {mode === "reports" &&
            report === "Student-wise" &&
            !status &&
            !course &&
            sortedStudents
              .filter((item) => !item.enrolments.length)
              .map((learner) => (
                <div key={learner.id} className={panel + " flex items-center justify-between gap-2"}>
                  <Link
                    className="min-h-11 content-center text-sm font-semibold hover:underline"
                    href={studentHref(learner.id)}
                  >
                    {learner.name}
                  </Link>
                  <p className="text-sm text-slate-600">No assigned courses</p>
                </div>
              ))}
          {!rows.length &&
            !(
              mode === "reports" &&
              report === "Student-wise" &&
              sortedStudents.length &&
              !course &&
              !status
            ) && <p className={panel + " text-sm text-slate-600"}>No records match this view.</p>}
        </>
      )}
      {notice && (
        <p role="status" className="text-sm">
          {notice}
        </p>
      )}
      {request.length > 0 && (
        <SchoolRequest
          title="Request Renewal"
          school={school}
          close={() => setRequest([])}
          description={
            request.length +
            " selected enrolment(s). Please confirm the centrally managed renewal arrangements."
          }
        >
          <ul className="divide-y divide-brand-primary/10 rounded-lg bg-brand-primary-light px-3 text-sm">
            {request.map(({ learner, row, key }) => (
              <li key={key} className="py-2">
                <strong>
                  {learner.name} · {row.course}
                </strong>
                <p>
                  Current expiry {date(row.expires)} · Proposed {date(renewalExpiry(row.expires, today))}
                </p>
              </li>
            ))}
          </ul>
        </SchoolRequest>
      )}
    </div>
  );
}
