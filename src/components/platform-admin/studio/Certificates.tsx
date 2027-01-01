import { useState } from "react";
import { Award, Download } from "lucide-react";
import {
  certificateArtwork,
  downloadCertificatePages,
  type CertificateTemplateData,
} from "../../student/certificate-template";
import { type AdminRole, type Records } from "../model";
import {
  caption,
  control,
  Dialog,
  Empty,
  heading,
  panel,
  prettyDate,
  primary,
  secondary,
  Select,
} from "../ui";
import { Text } from "./Fields";

type Operation = "Issue" | "Correct" | "Reissue" | "Revoke";
type CertificateStatus = "Eligible" | "Issued" | "Revoked";
export type CertificateChange = {
  status: CertificateStatus;
  current: CertificateTemplateData;
  history: {
    operation: Operation;
    reason: string;
    date: string;
    previousId: string;
  }[];
};
type Row = CertificateChange & {
  key: string;
  student: string;
  school: string;
  course: string;
};

export default function Certificates({
  records,
  role,
  today,
  changes,
  canCorrect,
  save,
}: {
  records: Records;
  role: AdminRole;
  today: string;
  changes: Record<string, CertificateChange>;
  canCorrect: boolean;
  save: (key: string, next: CertificateChange) => void;
}) {
  const [query, search] = useState("");
  const [school, setSchool] = useState("");
  const [course, setCourse] = useState("");
  const [status, setStatus] = useState("");
  const [checked, setChecked] = useState<string[]>([]);
  const [operation, setOperation] = useState<{ kind: Operation; row: Row }>();
  const [reason, setReason] = useState("");
  const [name, setName] = useState("");
  const [notification, notify] = useState("");
  const [busy, setBusy] = useState(false);
  const superAdmin = role === "super-admin";
  const rows: Row[] = records.assignments.flatMap((item) => {
    const student = records.students.find(
      (person) => person.id === item.studentId,
    );
    if (
      !student ||
      (item.certificate !== "Issued" && item.academic?.eligible !== true)
    )
      return [];
    const key = item.id;
    const historic = changes[key];
    const base: CertificateChange = {
      status: item.certificate === "Issued" ? "Issued" : "Eligible",
      current: {
        id: item.certificateId ?? "",
        student: student.name,
        course: item.course,
        date: prettyDate(item.academic?.completedOn ?? today),
      },
      history: [],
    };
    return [
      {
        ...(historic ?? base),
        key,
        student: student.name,
        school: student.schoolId,
        course: item.course,
      },
    ];
  });
  const schools = [
    ["personal", "Personal learners"],
    ...records.schools.map((item) => [item.id, item.name]),
  ] as readonly string[][];
  const courses = [...new Set(rows.map((row) => row.course))].sort();
  const filtered = rows.filter(
    (row) =>
      (!status || status === row.status) &&
      (!school || school === (row.school || "personal")) &&
      (!course || course === row.course) &&
      [row.student, row.current.id, row.current.student].some((value) =>
        value.toLowerCase().includes(query.trim().toLowerCase()),
      ),
  );
  const selected = filtered.filter(
    (row) => row.status === "Issued" && checked.includes(row.key),
  );
  const filtersChanged = () => setChecked([]);
  async function download(items: Row[]) {
    setBusy(true);
    notify("");
    try {
      const canvases = await Promise.all(
        items.map((row) => certificateArtwork(row.current)),
      );
      await downloadCertificatePages(
        canvases,
        items.length === 1
          ? items[0].current.id + "-sample.pdf"
          : "STEMBotica-certificate-samples.pdf",
      );
      notify(
        items.length +
          (items.length === 1 ? " sample downloaded." : " samples downloaded."),
      );
    } catch {
      notify("The sample PDF could not be generated. Try again.");
    } finally {
      setBusy(false);
    }
  }
  function review(kind: Operation, row: Row) {
    setOperation({ kind, row });
    setReason("");
    setName(row.current.student);
  }
  function commit() {
    if (!operation || !reason.trim() || !name.trim()) return;
    const { kind, row } = operation;
    if (kind === "Correct" ? !canCorrect : !superAdmin) return;
    const current = { ...row.current };
    if (kind === "Issue" || kind === "Reissue")
      current.id =
        "SB-DEMO-ADMIN-" + crypto.randomUUID().slice(0, 12).toUpperCase();
    if (kind === "Correct") current.student = name.trim();
    save(row.key, {
      status: kind === "Revoke" ? "Revoked" : "Issued",
      current,
      history: [
        ...row.history,
        {
          operation: kind,
          reason: reason.trim(),
          date: today,
          previousId: row.current.id,
        },
      ],
    });
    setOperation(undefined);
    setChecked([]);
    notify(kind + " recorded for a sample certificate.");
  }
  return (
    <section className="space-y-4">
      <p className={caption}>
        Review eligibility from fictional enrolments. Sample PDFs are
        watermarked. Course edits never alter existing certificate records.
      </p>
      <div
        className={panel + " grid gap-3 sm:grid-cols-2 xl:grid-cols-4"}
        aria-label="Certificate filters"
      >
        <label className="grid gap-1 text-sm font-medium">
          Search student or certificate ID
          <input
            type="search"
            className={control}
            value={query}
            onChange={(event) => {
              search(event.target.value);
              filtersChanged();
            }}
          />
        </label>
        <Select
          label="School"
          options={schools.map((item) => [item[0], item[1]])}
          all="All learners"
          value={school}
          onChange={(value) => {
            setSchool(value);
            filtersChanged();
          }}
        />
        <Select
          label="Course"
          options={courses}
          all="All courses"
          value={course}
          onChange={(value) => {
            setCourse(value);
            filtersChanged();
          }}
        />
        <Select
          label="Certificate status"
          options={["Eligible", "Issued", "Revoked"]}
          all="All statuses"
          value={status}
          onChange={(value) => {
            setStatus(value);
            filtersChanged();
          }}
        />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className={caption} role="status">
          {filtered.length} {filtered.length === 1 ? "record" : "records"}
          {notification && " · " + notification}
        </p>
        <button
          className={primary}
          disabled={busy || !selected.length}
          onClick={() => void download(selected)}
        >
          <Download size={16} aria-hidden /> Download selected (
          {selected.length})
        </button>
      </div>
      {filtered.length ? (
        <ul className="grid gap-3 xl:grid-cols-2">
          {filtered.map((row) => (
            <li key={row.key} className={panel + " min-w-0 space-y-3"}>
              <div className="flex items-start gap-3">
                <div className="rounded-xl bg-brand-primary-light p-2">
                  <Award size={20} aria-hidden />
                </div>
                <div className="min-w-0">
                  <p className={caption}>
                    {row.status} ·{" "}
                    {records.schools.find((item) => item.id === row.school)
                      ?.name ?? "Personal learner"}
                  </p>
                  <h2 className={heading + " break-words"}>
                    {row.current.student}
                  </h2>
                  <p className={caption}>{row.course}</p>
                  {row.current.id && (
                    <p className={caption + " break-all"}>
                      {row.current.id} · Completed {row.current.date}
                    </p>
                  )}
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {row.status === "Issued" && (
                  <>
                    <label className="flex min-h-11 items-center gap-2 pr-2 text-sm">
                      <input
                        type="checkbox"
                        className="accent-[#17463a]"
                        aria-label={
                          "Select " + row.current.student + " certificate"
                        }
                        checked={checked.includes(row.key)}
                        onChange={(event) =>
                          setChecked(
                            event.target.checked
                              ? [...checked, row.key]
                              : checked.filter((id) => id !== row.key),
                          )
                        }
                      />{" "}
                      Select
                    </label>
                    <button
                      className={secondary}
                      disabled={busy}
                      onClick={() => void download([row])}
                    >
                      Download PDF
                    </button>
                    <button
                      className={secondary}
                      disabled={!canCorrect}
                      onClick={() => review("Correct", row)}
                    >
                      Correct name
                    </button>
                    {superAdmin && (
                      <button
                        className={secondary}
                        onClick={() => review("Revoke", row)}
                      >
                        Revoke sample
                      </button>
                    )}
                  </>
                )}
                {superAdmin && row.status === "Eligible" && (
                  <button
                    className={primary}
                    onClick={() => review("Issue", row)}
                  >
                    Issue sample
                  </button>
                )}
                {superAdmin && row.status !== "Eligible" && (
                  <button
                    className={secondary}
                    onClick={() => review("Reissue", row)}
                  >
                    Reissue sample
                  </button>
                )}
              </div>
              {row.history.length > 0 && (
                <details>
                  <summary className="min-h-10 cursor-pointer py-2 text-sm font-medium">
                    Sample history
                  </summary>
                  <ul className="space-y-1">
                    {row.history.map((entry, index) => (
                      <li key={index} className={caption + " break-words"}>
                        {entry.operation} · {prettyDate(entry.date)} ·{" "}
                        {entry.reason}
                        {entry.previousId &&
                          " · Previous ID " + entry.previousId}
                      </li>
                    ))}
                  </ul>
                </details>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <Empty>No certificate records match these filters.</Empty>
      )}
      {operation && (
        <Dialog
          title={operation.kind + " sample certificate"}
          close={() => setOperation(undefined)}
        >
          <div className="space-y-3">
            <p className={caption}>
              {operation.row.student} · {operation.row.course}
            </p>
            {operation.kind === "Correct" && (
              <Text
                label="Corrected learner name"
                value={name}
                change={setName}
                max={120}
              />
            )}
            <Text label="Reason" value={reason} change={setReason} lines={3} />
            <button
              className={primary}
              disabled={!reason.trim() || !name.trim()}
              onClick={commit}
            >
              Confirm {operation.kind.toLowerCase()}
            </button>
          </div>
        </Dialog>
      )}
    </section>
  );
}
