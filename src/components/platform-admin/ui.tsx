import { useEffect, useRef, type ReactNode } from "react";
import { X } from "lucide-react";
import { courses } from "./fixtures";

export const panel =
  "rounded-2xl border border-brand-primary/12 bg-white p-4 sm:p-5";
export const control =
  "min-h-11 w-full min-w-0 rounded-lg border border-slate-400 bg-white px-3 py-2 text-sm text-slate-900";
export const secondary =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-brand-primary/25 bg-white px-3 py-2 text-sm font-semibold text-brand-primary hover:bg-brand-primary-light disabled:opacity-55";
export const primary =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-brand-primary px-4 py-2 text-sm font-semibold text-white hover:bg-[#28554a] disabled:opacity-55";
export const caption = "text-sm leading-relaxed text-slate-600";
export const heading = "text-lg font-bold tracking-tight";
export const prettyDate = (date: string) =>
  new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeZone: "UTC",
  }).format(new Date(date));

export function Field({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <label className="grid min-w-0 content-start gap-1 text-sm font-medium">
      {label}
      {children}
    </label>
  );
}

export function Select({
  label,
  value,
  onChange,
  options,
  all,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: readonly (string | readonly [string, string])[];
  all?: string;
}) {
  return (
    <Field label={label}>
      <select
        aria-label={label}
        className={control}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        {all && <option value="">{all}</option>}
        {options.map((entry) =>
          typeof entry === "string" ? (
            <option key={entry}>{entry}</option>
          ) : (
            <option key={entry[0]} value={entry[0]}>
              {entry[1]}
            </option>
          ),
        )}
      </select>
    </Field>
  );
}

export function CourseChecks({
  values,
  change,
  legend = "Courses",
}: {
  values: string[];
  change: (values: string[]) => void;
  legend?: string;
}) {
  return (
    <fieldset className="space-y-1">
      <legend className="mb-1 text-sm font-semibold">{legend}</legend>
      <div className="grid gap-1 md:grid-cols-2">
        {courses.map((course) => (
          <label
            key={course.id}
            className="flex min-h-10 items-start gap-2 rounded-lg bg-brand-primary-light/55 px-2 py-2 text-sm"
          >
            <input
              className="mt-1 accent-[#17463a]"
              type="checkbox"
              checked={values.includes(course.id)}
              onChange={(event) =>
                change(
                  event.target.checked
                    ? [...values, course.id]
                    : values.filter((id) => id !== course.id),
                )
              }
            />
            <span>{course.title}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function Dialog({
  title,
  close,
  children,
}: {
  title: string;
  close: () => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    ref.current?.showModal();
  }, []);
  return (
    <dialog
      ref={ref}
      aria-labelledby="platform-dialog-title"
      onCancel={(event) => {
        event.preventDefault();
        close();
      }}
      className="m-auto w-[calc(100%-2rem)] max-w-xl rounded-2xl p-0 text-brand-primary shadow-xl backdrop:bg-slate-950/45"
    >
      <section className="max-h-[85dvh] overflow-y-auto p-4 sm:p-6">
        <header className="mb-4 flex items-start justify-between gap-3">
          <h2 id="platform-dialog-title" className={heading}>
            {title}
          </h2>
          <button
            className={secondary}
            type="button"
            onClick={close}
            aria-label="Close dialog"
          >
            <X size={18} />
          </button>
        </header>
        {children}
      </section>
    </dialog>
  );
}

export function downloadBytes(bytes: BlobPart, filename: string, type: string) {
  const url = URL.createObjectURL(new Blob([bytes], { type }));
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function Empty({ children }: { children: ReactNode }) {
  return (
    <div className={panel + " border-dashed text-sm text-slate-600"}>
      {children}
    </div>
  );
}
