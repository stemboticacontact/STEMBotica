"use client";
import { useEffect, useRef, useState } from "react";
import { Lightbulb, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { measure } from "@/lib/measure";
import {
  initial,
  adjust,
  correct,
  restore,
  success,
  lampOn,
  steps,
  feedback,
  storageKey,
  type State,
} from "@/lib/streetLight";
import { StreetScene } from "./StreetScene";

export function StreetLight({ related, outcomes }: { related?: string; outcomes: string[] }) {
  const [s, set] = useState(() => initial());
  const panel = useRef<HTMLDivElement>(null);
  useEffect(() => {
    try {
      set(restore(localStorage.getItem(storageKey)));
    } catch {
      /* Session only */
    }
  }, []);
  const step = steps[s.step - 1];
  const done = s.step === 4;
  const free = s.step === 5;
  const on = lampOn(s);
  function update(next: State, navigate = false) {
    if (!s.started && next.started && !navigate) measure("challenge_start");
    if (navigate && next.step === s.step + 1 && s.step <= 3) measure("challenge_step", String(s.step));
    if (next.step === 4 && s.step === 3) measure("challenge_complete");
    set(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
    } catch {
      /* Storage is optional. */
    }
    if (navigate) {
      panel.current?.focus({ preventScroll: true });
      panel.current?.scrollIntoView({ block: "start" });
    }
  }
  function slider(threshold: boolean) {
    const value = threshold ? s.threshold : s.daylight;
    return (
      <label className="block text-sm font-semibold text-brand-primary">
        <span className="flex justify-between">
          {threshold ? "Switch-on point" : "Daylight"}
          <span>{value}%</span>
        </span>
        <input
          type="range"
          className="block h-10 w-full cursor-pointer accent-brand-green"
          min="0"
          max="100"
          value={value}
          aria-valuetext={value + "%"}
          onChange={(e) =>
            update(
              free
                ? { ...s, [threshold ? "threshold" : "daylight"]: e.target.valueAsNumber }
                : adjust(s, e.target.valueAsNumber),
            )
          }
        />
      </label>
    );
  }
  return (
    <div
      ref={panel}
      tabIndex={-1}
      className="grid items-center gap-6 focus:outline-none lg:grid-cols-2 lg:gap-10"
    >
      <div>
        <StreetScene daylight={s.daylight} on={on} />
        <div className="my-3 flex flex-wrap items-center justify-between gap-2 text-sm font-semibold">
          <span>Sensor · {s.daylight}% daylight</span>
          <span
            className={`inline-flex items-center gap-1 rounded-full px-3 py-1 ${on ? "bg-amber-100 text-amber-950" : "bg-slate-100 text-slate-800"}`}
          >
            <Lightbulb size={16} /> Lamp {on ? "ON" : "OFF"}
          </span>
        </div>
        {!done && (
          <>
            {s.step === 3 && (
              <label className="mb-3 block rounded-lg bg-brand-primary-light p-3 font-mono text-sm font-semibold">
                IF daylight{" "}
                <select
                  className="my-1 rounded-md border bg-white px-2 py-2"
                  aria-label="Comparison"
                  value={s.below ? "<" : ">"}
                  onChange={(e) => update(correct(s, e.target.value === "<"))}
                >
                  <option value=">">&gt; greater than</option>
                  <option value="<">&lt; less than</option>
                </select>{" "}
                40%
                <br />
                THEN lamp ON · ELSE lamp OFF
              </label>
            )}
            {s.step !== 2 && slider(false)}
            {(s.step === 2 || free) && slider(true)}
          </>
        )}
        <p className="text-xs leading-relaxed text-slate-600">
          Simulation · Daylight is an illustrative light level, not a raw sensor reading.
        </p>
      </div>
      <div className="space-y-4 text-sm leading-relaxed text-slate-700 sm:text-base" aria-live="polite">
        {step ? (
          <>
            <div className="flex gap-2" aria-hidden="true">
              {steps.map((x, i) => (
                <span
                  key={x.title}
                  className={`h-1.5 w-12 rounded-full ${i < s.step ? "bg-brand-green" : "bg-slate-200"}`}
                />
              ))}
            </div>
            <p className="text-xs font-bold uppercase tracking-wider text-brand-green">
              Challenge {s.step} of 3
            </p>
            <h4 className="text-xl font-bold text-slate-900 sm:text-2xl">{step.title}</h4>
            <p>{step.instruction}</p>
            <p className="text-sm">
              <strong>Learning goal</strong> · {step.goal}
            </p>
            <p className="rounded-xl bg-brand-primary-light p-4 text-sm font-medium text-brand-primary">
              {feedback(s)}
            </p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <Button
                disabled={!success(s)}
                onClick={() => update(s.step === 3 ? { ...s, step: 4 } : initial(s.step + 1), true)}
              >
                {s.step === 3 ? "Finish Challenge" : "Next Challenge"}
              </Button>
              <button
                className="min-h-11 font-semibold text-brand-green"
                onClick={() => update(initial(s.step), true)}
              >
                Retry
              </button>
              {s.step > 1 && (
                <button className="min-h-11 underline" onClick={() => update(initial(s.step - 1), true)}>
                  Previous
                </button>
              )}
            </div>
          </>
        ) : done ? (
          <>
            <h4 className="text-2xl font-bold text-brand-primary">You Made the Street Light Work!</h4>
            <p>
              You explored how a sensor measures light, changed a switching condition and corrected a
              programming mistake.
            </p>
            <p className="text-sm font-medium text-brand-green">{outcomes.join(" · ")}</p>
            {related && <Button href={related}>Explore the Related Course</Button>}
            <button
              className="block min-h-11 font-semibold underline"
              onClick={() => update({ ...s, step: 5 }, true)}
            >
              Continue Experimenting
            </button>
          </>
        ) : (
          <>
            <h4 className="text-xl font-bold">Experiment with both settings</h4>
            <p>
              Predict what happens if the values match. Then set the switch-on point just above the daylight
              level.
            </p>
            <p>{feedback(s)}</p>
            <Button variant="outline" onClick={() => update({ ...s, step: 4 }, true)}>
              Back to results
            </Button>
          </>
        )}
        <button
          className="flex min-h-10 items-center gap-2 text-sm font-semibold text-brand-primary"
          onClick={() => {
            measure("challenge_restart");
            update(initial(), true);
          }}
        >
          <RotateCcw size={16} />
          {step ? "Restart" : "Try Again"}
        </button>
      </div>
    </div>
  );
}
