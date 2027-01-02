import type { ReactNode } from "react";
import { Modal } from "@/components/ui/Modal";
import { actionStyles, formControl } from "@/lib/siteStyles";
import { courses } from "./fixtures";

export const panel =
  "rounded-2xl border border-brand-primary/12 bg-white p-4 sm:p-5";
export const control =
  formControl + " w-full";
export const secondary =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold disabled:opacity-55 " + actionStyles.outline;
export const primary =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold disabled:opacity-55 " + actionStyles.solid;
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
  return (
    <Modal
      label={title}
      close={close}
      closeLabel="Close dialog"
      focusInput={false}
      dismissOnBackdrop={false}
    >
      {children}
    </Modal>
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
