"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Award, Download, Eye, ShieldCheck } from "lucide-react";
import { supportLink } from "@/lib/support";
import { Modal } from "../ui/Modal";
import {
  certificateArtwork,
  downloadCertificate,
  type CertificateTemplateData,
} from "./certificate-template";

export type CertificateRecord = CertificateTemplateData & {
  courseId: string;
  slug: string;
  state: "eligible" | "pending" | "issued";
};
const labels = { eligible: "Eligible", pending: "Pending issuance", issued: "Issued sample" };
const action =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-brand-primary px-4 text-sm font-semibold text-white hover:bg-[#245647]";
const link = "inline-flex min-h-11 items-center gap-2 text-sm font-semibold underline underline-offset-4";

function SampleArt({ record }: { record: CertificateRecord }) {
  const [image, setImage] = useState("");
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let active = true;
    certificateArtwork(record).then(
      (canvas) => {
        if (active) setImage(canvas.toDataURL("image/png"));
      },
      () => {
        if (active) setFailed(true);
      },
    );
    return () => {
      active = false;
    };
  }, [record]);
  if (failed) return <p role="status">The sample preview is unavailable. Close and reopen to retry.</p>;
  if (!image) return <p role="status">Preparing sample…</p>;
  // The artwork is generated in the browser and contains a watermarked sample only.
  // eslint-disable-next-line @next/next/no-img-element
  return (
    <img
      src={image}
      width={1200}
      height={800}
      className="h-auto w-full rounded-xl"
      alt={"Watermarked certificate sample for " + record.student + " · " + record.course}
    />
  );
}

export function StudentCertificates({
  records,
  school,
  selected,
  nameKey,
}: {
  records: CertificateRecord[];
  school?: string;
  selected?: string;
  nameKey: string;
}) {
  const [view, setView] = useState(selected ?? "");
  const [edit, setEdit] = useState("");
  const [names, setNames] = useState<Record<string, string>>(() => {
    try {
      return JSON.parse(sessionStorage.getItem(nameKey) || "{}");
    } catch {
      return {};
    }
  });
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const model = (record: CertificateRecord) =>
    record.state === "issued" ? record : { ...record, student: names[record.courseId] || record.student };
  const viewing = records.find((row) => row.courseId === view);
  const editing = records.find((row) => row.courseId === edit);
  async function download(record: CertificateRecord) {
    setBusy(true);
    setStatus("");
    try {
      await downloadCertificate(await certificateArtwork(model(record)), record.id);
    } catch {
      setStatus("The PDF could not be prepared. Try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-5">
      {records.length ? (
        <div className="grid gap-4 lg:grid-cols-2">
          {records.map((record) => (
            <article
              key={record.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-brand-primary/15 bg-white shadow-sm"
            >
              <div className="grid min-h-32 place-items-center border-b border-brand-primary/10 bg-[#eaf0e9] p-4">
                <div className="w-full max-w-[16rem] rounded-lg border border-brand-primary/20 bg-[#fbf9f0] p-3 text-center">
                  <Award className="mx-auto mb-1" size={24} aria-hidden />
                  <p className="font-serif text-base font-semibold">Certificate of Completion</p>
                  <p className="mt-1 text-xs font-semibold text-[#93501c]">Watermarked sample</p>
                </div>
              </div>
              <div className="flex flex-1 flex-col gap-3 p-4 sm:p-5">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <h2 className="text-base font-semibold">{record.course}</h2>
                  <span className="rounded-full bg-brand-primary-light px-2.5 py-1 text-xs font-semibold">
                    {labels[record.state]}
                  </span>
                </div>
                <dl className="grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <dt className="text-slate-600">Completed</dt>
                    <dd>{record.date}</dd>
                  </div>
                  <div className="min-w-0">
                    <dt className="text-slate-600">Sample ID</dt>
                    <dd className="break-all">{record.id}</dd>
                  </div>
                  <div className="col-span-2">
                    <dt className="text-slate-600">Certificate name</dt>
                    <dd>{model(record).student}</dd>
                  </div>
                </dl>
                {record.state === "pending" && (
                  <p className="text-sm text-slate-600">
                    This sample is awaiting issuance. PDF download will appear once issued.
                  </p>
                )}
                <div className="mt-auto flex flex-wrap gap-2 pt-2">
                  <button className={action} onClick={() => setView(record.courseId)}>
                    <Eye size={16} aria-hidden />
                    View Certificate
                  </button>
                  {record.state === "issued" && (
                    <button className={link + " px-2"} disabled={busy} onClick={() => void download(record)}>
                      <Download size={16} aria-hidden />
                      Download PDF
                    </button>
                  )}
                </div>
                {record.state === "issued" && (
                  <Link className={link} href={supportLink("student", record.slug, "certificate")}>
                    Request an issued certificate correction
                  </Link>
                )}
                {record.state !== "issued" &&
                  (school ? (
                    <p className="text-sm text-slate-600">
                      Ask your school coordinator to correct your certificate name.
                    </p>
                  ) : (
                    <button className={link + " self-start"} onClick={() => setEdit(record.courseId)}>
                      Review certificate name
                    </button>
                  ))}
              </div>
            </article>
          ))}
        </div>
      ) : (
        <section className="rounded-2xl border border-brand-primary/15 bg-white p-7 text-center">
          <Award aria-hidden className="mx-auto mb-3" size={31} />
          <h2 className="text-lg font-semibold">No certificates yet</h2>
          <p className="mt-2 text-sm text-slate-600">
            Certificates appear here after you meet a course’s completion requirements.
          </p>
        </section>
      )}
      {status && (
        <p role="status" className="text-sm">
          {status}
        </p>
      )}
      {viewing && (
        <Modal label="View Certificate" close={() => setView("")} style="m-auto max-w-3xl rounded-2xl">
          <SampleArt record={model(viewing)} />
          <div className="mt-3 flex flex-wrap gap-3">
            {viewing.state === "issued" && (
              <button disabled={busy} className={action} onClick={() => void download(viewing)}>
                <Download size={16} aria-hidden />
                Download PDF
              </button>
            )}
            <Link className={link} href={"/verify-certificate/?id=" + encodeURIComponent(viewing.id)}>
              <ShieldCheck size={16} aria-hidden />
              Open verification page
            </Link>
          </div>
          {status && (
            <p role="status" className="text-sm">
              {status}
            </p>
          )}
        </Modal>
      )}
      {editing && editing.state !== "issued" && !school && (
        <Modal label="Review certificate name" close={() => setEdit("")}>
          <form
            className="space-y-3"
            onSubmit={(event) => {
              event.preventDefault();
              const name = String(new FormData(event.currentTarget).get("name") ?? "").trim();
              if (!name) return;
              const updated = { ...names, [editing.courseId]: name };
              setNames(updated);
              try {
                sessionStorage.setItem(nameKey, JSON.stringify(updated));
              } catch {
                /* Preview still works in memory. */
              }
              setEdit("");
              setStatus("Sample name updated for this preview.");
            }}
          >
            <p className="text-sm text-slate-600">
              Review the name before first issuance. Changes apply to this fictional preview.
            </p>
            <label className="block text-sm font-semibold">
              Name on certificate
              <input
                name="name"
                defaultValue={model(editing).student}
                maxLength={80}
                pattern=".*\S.*"
                required
                className="mt-1 block min-h-11 w-full rounded-lg border border-slate-300 px-3"
              />
            </label>
            <button className={action}>Apply Sample Name</button>
          </form>
        </Modal>
      )}
    </div>
  );
}
