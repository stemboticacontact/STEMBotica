import { useId, type ReactNode } from "react";
import { control } from "../ui";

export function Text({
  label,
  value,
  change,
  lines,
  max = 1000,
}: {
  label: string;
  value: string;
  change: (value: string) => void;
  lines?: number;
  max?: number;
}) {
  const id = useId();
  return (
    <div className="grid min-w-0 gap-1">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      {lines ? (
        <textarea
          id={id}
          rows={lines}
          className={control}
          maxLength={max}
          value={value}
          onChange={(event) => change(event.target.value)}
        />
      ) : (
        <input
          id={id}
          className={control}
          maxLength={max}
          value={value}
          onChange={(event) => change(event.target.value)}
        />
      )}
    </div>
  );
}

export function Toggle({
  checked,
  change,
  children,
}: {
  checked: boolean;
  change: (checked: boolean) => void;
  children: ReactNode;
}) {
  return (
    <label className="flex min-h-10 items-start gap-2 py-2 text-sm">
      <input
        type="checkbox"
        className="mt-1 accent-[#17463a]"
        checked={checked}
        onChange={(event) => change(event.target.checked)}
      />
      <span>{children}</span>
    </label>
  );
}

export function Checks({
  legend,
  options,
  values,
  change,
}: {
  legend: string;
  options: readonly (readonly [string, string])[];
  values: string[];
  change: (ids: string[]) => void;
}) {
  return (
    <fieldset className="rounded-xl border border-brand-primary/15 px-3 pb-2">
      <legend className="px-1 text-sm font-semibold">{legend}</legend>
      <div className="grid gap-x-3 sm:grid-cols-2">
        {options.map(([id, label]) => (
          <Toggle
            key={id}
            checked={values.includes(id)}
            change={(checked) =>
              change(
                checked
                  ? [...values, id]
                  : values.filter((value) => value !== id),
              )
            }
          >
            {label}
          </Toggle>
        ))}
      </div>
    </fieldset>
  );
}
