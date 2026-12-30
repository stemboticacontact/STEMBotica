"use client";

import Link from "next/link";
import { useState, type KeyboardEvent } from "react";
import { Download, ExternalLink } from "lucide-react";
import { resources, sampleCode, type CourseResource, type PracticalMethod } from "./lesson-data";

export const practicalChecklist = [
  "I ran the test.",
  "I recorded the results.",
  "I checked the results against my prediction.",
];
export function Practical({
  methods,
  checks,
  onChecks,
}: {
  methods: PracticalMethod[];
  checks: Record<string, string[]>;
  onChecks: (method: string, values: string[]) => void;
}) {
  const [selected, select] = useState(0);
  const method = methods[selected];
  const checked = checks[method.id] ?? [];
  const label = (id: PracticalMethod["id"]) =>
    id === "virtual" ? "Virtual Practical" : "Hardware Practical";
  function keyboard(e: KeyboardEvent<HTMLButtonElement>) {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)) return;
    e.preventDefault();
    const next = e.key === "Home" ? 0 : e.key === "End" ? methods.length - 1 : 1 - selected;
    select(next);
    document.getElementById("method-" + next)?.focus();
  }

  return (
    <div className="space-y-5">
      {methods.length > 1 && (
        <>
          <div role="tablist" aria-label="Practical method" className="flex flex-wrap gap-2">
            {methods.map((item, index) => (
              <button
                key={item.id}
                id={"method-" + index}
                role="tab"
                aria-controls="method-detail"
                aria-selected={selected === index}
                tabIndex={selected === index ? 0 : -1}
                onKeyDown={keyboard}
                onClick={() => select(index)}
                className="min-h-11 rounded-lg bg-brand-primary-light px-3 text-sm font-semibold aria-selected:bg-brand-primary aria-selected:text-white"
              >
                {label(item.id)}
              </button>
            ))}
          </div>
          <p className="text-sm text-slate-600">Choose either method. Both count toward the same lesson.</p>
        </>
      )}
      <div
        id="method-detail"
        role={methods.length > 1 ? "tabpanel" : undefined}
        aria-labelledby={methods.length > 1 ? "method-" + selected : undefined}
        className="space-y-5 text-sm leading-relaxed"
      >
        <section>
          <h3 className="mb-1 font-semibold">What you need</h3>
          <p>{method.requirements}</p>
        </section>
        <section>
          <h3 className="mb-1 font-semibold">Instructions</h3>
          <ol className="list-decimal space-y-1 pl-5">
            {method.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </section>
        <section>
          <h3 className="mb-1 font-semibold">Test your results</h3>
          <p>{method.test}</p>
        </section>
        <section>
          <h3 className="mb-1 font-semibold">Troubleshooting</h3>
          <p>{method.troubleshooting}</p>
        </section>
        <fieldset className="space-y-2 rounded-xl border border-brand-primary/15 p-3">
          <legend className="px-1 font-semibold">Practical self-check</legend>
          {practicalChecklist.map((item) => (
            <label key={item} className="flex min-h-11 items-center gap-2">
              <input
                type="checkbox"
                className="size-4 shrink-0 accent-[#183d35]"
                checked={checked.includes(item)}
                onChange={(event) =>
                  onChecks(
                    method.id,
                    event.target.checked ? [...checked, item] : checked.filter((value) => value !== item),
                  )
                }
              />
              {item}
            </label>
          ))}
        </fieldset>
        {method.platform && (
          <a
            href={method.platform.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 font-semibold underline"
          >
            {method.platform.name} <ExternalLink size={15} aria-hidden />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        )}
        {method.kit && (
          <Link
            className="inline-flex min-h-11 items-center font-semibold underline"
            href={"/kits/" + method.kit + "/"}
          >
            View optional compatible kit
          </Link>
        )}
      </div>
    </div>
  );
}

function download(file: CourseResource) {
  const url = URL.createObjectURL(new Blob([file.text], { type: file.mime }));
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = file.filename;
  anchor.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function LessonResources({ showCode }: { showCode: boolean }) {
  const [message, report] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(sampleCode.text);
      report("Code copied.");
    } catch {
      report("Clipboard unavailable. Select the code or download the file.");
    }
  }
  return (
    <section className="space-y-3">
      <h2 className="text-lg font-semibold">Learning Resources</h2>
      <ul className="grid gap-2 sm:grid-cols-2">
        {resources.map((file) => (
          <li key={file.filename}>
            <button
              onClick={() => download(file)}
              className="flex min-h-11 w-full items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 text-left text-sm hover:bg-brand-primary-light"
            >
              <Download size={16} aria-hidden className="shrink-0" />
              {file.label}
            </button>
          </li>
        ))}
      </ul>
      {showCode && (
        <div className="rounded-xl border border-slate-200 bg-white p-3">
          <div className="flex flex-wrap items-center justify-between gap-x-3 text-sm">
            <h3 className="font-semibold">Sample code</h3>
            <div className="flex flex-wrap gap-x-3">
              <button className="min-h-11 underline" onClick={copy}>
                Copy Code
              </button>
              <button className="min-h-11 underline" onClick={() => download(sampleCode)}>
                Download Code
              </button>
            </div>
          </div>
          <pre className="overflow-x-auto rounded-lg bg-[#133b31] p-3 text-xs leading-relaxed text-[#ecf7ed]">
            <code>{sampleCode.text}</code>
          </pre>
          <p role="status" className="text-xs leading-relaxed">
            {message}
          </p>
        </div>
      )}
    </section>
  );
}
