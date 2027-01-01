import { useState } from "react";
import { FileSpreadsheet, Upload } from "lucide-react";
import { registrationWorkbook } from "../school-admin/registration-workbook";
import { csvDocument } from "../school-admin/csv";
import { type ImportRow, type Records, type Student } from "./model";
import { readRegistration, reviewRegistration } from "./registration";
import {
  caption,
  control,
  CourseChecks,
  Dialog,
  downloadBytes,
  Empty,
  heading,
  panel,
  primary,
  secondary,
  Select,
} from "./ui";

export default function Onboarding({
  records,
  importRows,
}: {
  records: Records;
  importRows: (rows: ImportRow[]) => Student[];
}) {
  const [schoolId, setSchool] = useState("");
  const [rows, setRows] = useState<ImportRow[]>([]);
  const [fileIssue, setFileIssue] = useState("");
  const [uploading, setUploading] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const [receipt, setReceipt] = useState<Student[]>([]);
  const [downloaded, setDownloaded] = useState(false);
  const schools = records.schools.filter(
    (school) => school.status === "Active",
  );
  const invalid = rows.filter(
    (row) => row.errors.length || !row.courseIds.length,
  ).length;

  async function upload(file?: File) {
    setRows([]);
    setReceipt([]);
    setDownloaded(false);
    setFileIssue("");
    if (!file) return;
    if (!file.name.toLowerCase().endsWith(".xlsx") || file.size > 2_000_000) {
      setFileIssue("Choose an .xlsx registration workbook smaller than 2 MB.");
      return;
    }
    setUploading(true);
    try {
      const parsed = reviewRegistration(
        readRegistration(new Uint8Array(await file.arrayBuffer())),
        schoolId,
        records.students,
      );
      setRows(parsed);
      if (!parsed.length)
        setFileIssue(
          "The workbook has no student rows. Enter student details and upload it again.",
        );
    } catch (error) {
      setFileIssue(
        error instanceof Error
          ? error.message
          : "This workbook could not be read.",
      );
    } finally {
      setUploading(false);
    }
  }

  if (!schools.length)
    return (
      <Empty>
        Add an active school in this preview before importing student records.
      </Empty>
    );
  return (
    <div className="space-y-4">
      <section className={panel + " space-y-4"}>
        <div>
          <h2 className={heading}>Import a school registration workbook</h2>
          <p className={caption}>
            Use fictional student details. Enter requested course titles or IDs
            separated by semicolons. You can also choose courses during review.
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <fieldset disabled={uploading}>
            <Select
              label="School for import"
              value={schoolId}
              onChange={(id) => {
                setSchool(id);
                setRows([]);
                setReceipt([]);
                setDownloaded(false);
                setFileIssue("");
              }}
              all="Choose a school"
              options={schools.map((school) => [school.id, school.name])}
            />
          </fieldset>
          <label className="grid gap-1 text-sm font-medium">
            Registration workbook
            <input
              key={schoolId}
              type="file"
              accept=".xlsx"
              disabled={!schoolId || uploading}
              className={
                control +
                " file:mr-2 file:cursor-pointer file:border-0 file:bg-transparent file:font-semibold disabled:opacity-55"
              }
              onChange={(event) => {
                void upload(event.target.files?.[0]);
                event.currentTarget.value = "";
              }}
            />
          </label>
        </div>
        <button
          type="button"
          disabled={!schoolId || uploading}
          className={secondary}
          onClick={async () => {
            const data = await registrationWorkbook(schoolId);
            downloadBytes(
              new Uint8Array(data),
              "STEMBotica-school-registration.xlsx",
              "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
            );
          }}
        >
          <FileSpreadsheet size={17} aria-hidden /> Download registration
          template
        </button>
        {uploading && (
          <p role="status" className={caption}>
            Reading workbook…
          </p>
        )}
        {fileIssue && (
          <p role="alert" className="text-sm font-semibold text-red-800">
            {fileIssue}
          </p>
        )}
      </section>
      {rows.length > 0 && (
        <section className={panel + " space-y-3"}>
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className={heading}>Review student rows</h2>
              <p role="status" className={caption}>
                {rows.length} rows · {invalid} need attention
              </p>
            </div>
            <button
              className={primary}
              disabled={invalid > 0}
              onClick={() => setConfirm(true)}
            >
              <Upload size={17} aria-hidden /> Review and confirm import
            </button>
          </div>
          {rows.map((row) => (
            <article
              className="space-y-2 rounded-xl border border-brand-primary/15 p-3"
              key={row.line}
            >
              <h3 className="break-words text-sm font-bold">
                Row {row.line} · {row.name || "Missing student name"}
              </h3>
              <p className={caption}>
                Class {row.grade || "—"} · Section {row.section || "—"}
                {row.roll ? " · Roll " + row.roll : ""}
              </p>
              {row.errors.length > 0 && (
                <ul className="list-disc pl-5 text-sm text-red-800">
                  {row.errors.map((error) => (
                    <li key={error}>{error}</li>
                  ))}
                </ul>
              )}
              {row.errors.length === 0 && (
                <CourseChecks
                  legend={"Assignments for " + row.name}
                  values={row.courseIds}
                  change={(courseIds) =>
                    setRows(
                      rows.map((item) =>
                        item.line === row.line ? { ...item, courseIds } : item,
                      ),
                    )
                  }
                />
              )}
              {row.errors.length === 0 && !row.courseIds.length && (
                <p className="text-sm text-red-800">
                  Select at least one course.
                </p>
              )}
            </article>
          ))}
          {rows.some((row) => row.errors.length) && (
            <p className={caption}>
              Correct the workbook and upload it again to resolve validation
              errors.
            </p>
          )}
        </section>
      )}
      {receipt.length > 0 && (
        <section
          className={panel + " space-y-2"}
          aria-label="Initial distribution sheet"
        >
          <h2 className={heading}>Initial distribution sheet</h2>
          <p role="status" className={caption}>
            {receipt.length} sample accounts added to this preview. The download
            uses fictional account references and a setup placeholder. Available
            once per import.
          </p>
          <button
            className={secondary}
            disabled={downloaded}
            onClick={() => {
              downloadBytes(
                csvDocument([
                  ["Student", "School ID", "Sample username", "Initial setup"],
                  ...receipt.map((student) => [
                    student.name,
                    student.schoolId.toUpperCase(),
                    student.username,
                    "DEMO ONLY · Set up through authorised issuance",
                  ]),
                ]),
                "STEMBotica-initial-distribution-SAMPLE.csv",
                "text/csv;charset=utf-8",
              );
              setDownloaded(true);
            }}
          >
            {downloaded
              ? "Sample sheet downloaded"
              : "Download sample distribution sheet"}
          </button>
        </section>
      )}
      {confirm && (
        <Dialog title="Confirm preview import" close={() => setConfirm(false)}>
          <p className={caption}>
            Add {rows.length} fictional students and{" "}
            {rows.reduce((count, row) => count + row.courseIds.length, 0)}{" "}
            course assignments for{" "}
            {schools.find((school) => school.id === schoolId)?.name}?
          </p>
          <button
            className={primary + " mt-4"}
            onClick={() => {
              const added = importRows(rows);
              if (added.length) {
                setRows([]);
                setReceipt(added);
                setDownloaded(false);
              } else
                setFileIssue(
                  "The school roster changed. Upload the workbook again to review duplicates.",
                );
              setConfirm(false);
            }}
          >
            Confirm sample import
          </button>
        </Dialog>
      )}
    </div>
  );
}
