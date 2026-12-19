"use client";

import { useEffect, useState } from "react";
import { Lightbulb } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { legacySolved } from "@/lib/challenges";
import { measure } from "@/lib/measure";
import { adjust, initial, lampOn, restore, storageKey } from "@/lib/streetLight";
import { StreetScene } from "./StreetScene";

const activitiesKey = "stembotica:activities:v2";
const lightKey = "light-1";
const defaultAttempt = { daylight: initial().daylight, done: false };
type SavedProgress = { attempts?: Record<string, unknown> };

function readProgress(): SavedProgress | null {
  const saved: unknown = JSON.parse(localStorage.getItem(activitiesKey) ?? "null");
  return saved && typeof saved === "object" ? saved : null;
}

export function StreetLight({ relatedHref }: { relatedHref?: string }) {
  const [attempt, setAttempt] = useState(defaultAttempt);
  const on = lampOn(adjust(initial(), attempt.daylight));

  useEffect(() => {
    try {
      const saved = readProgress();
      const light = saved?.attempts?.[lightKey];
      if (light && typeof light === "object") {
        const { daylight, done } = light as Partial<typeof defaultAttempt>;
        setAttempt({
          daylight:
            typeof daylight === "number" && Number.isInteger(daylight) && daylight >= 0 && daylight <= 100
              ? daylight
              : defaultAttempt.daylight,
          done: done === true,
        });
      } else if (!saved) {
        const old = restore(localStorage.getItem(storageKey));
        setAttempt({
          daylight: old.step === 1 ? old.daylight : defaultAttempt.daylight,
          done: legacySolved(old),
        });
      }
    } catch {
      // The experiment also works when browser storage is unavailable.
    }
  }, []);

  function changeDaylight(daylight: number) {
    const done = attempt.done || lampOn(adjust(initial(), daylight));
    const next = { daylight, done };
    if (done && !attempt.done) measure("challenge_complete", "light");
    setAttempt(next);
    try {
      const saved = readProgress();
      if (!saved?.attempts?.[lightKey]) measure("challenge_start", "light");
      localStorage.setItem(
        activitiesKey,
        JSON.stringify({ ...saved, attempts: { ...saved?.attempts, [lightKey]: next } }),
      );
    } catch {
      // Keep the current slider value in memory.
    }
  }

  return (
    <div className="mx-auto mt-4 grid max-w-5xl gap-3 rounded-2xl border border-slate-200 bg-white p-3 sm:p-5 md:grid-cols-[3fr_2fr] md:grid-rows-[1fr_1fr] md:gap-x-7">
      <div className="md:col-start-2 md:row-start-1 md:self-end">
        <h3 className="text-lg font-bold leading-snug text-slate-900 sm:text-xl">
          Can you light up the street?
        </h3>
        <p className="mt-1 text-sm leading-relaxed text-slate-600 sm:text-base">
          Move the slider towards darkness and watch what happens.
        </p>
      </div>

      <div className="min-w-0 md:col-start-1 md:row-span-2 md:row-start-1 md:self-center">
        <StreetScene daylight={attempt.daylight} on={on} />
        <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-sm font-semibold text-brand-primary">
          <label htmlFor="street-daylight">Daylight · {attempt.daylight}%</label>
          <span
            role="status"
            className={
              on
                ? "rounded-full bg-amber-100 px-2.5 py-1 text-amber-950"
                : "rounded-full bg-slate-100 px-2.5 py-1 text-slate-800"
            }
          >
            <Lightbulb size={16} className="mr-1 inline" aria-hidden="true" />
            Lamp {on ? "ON" : "OFF"}
          </span>
        </div>
        <input
          id="street-daylight"
          type="range"
          className="block h-11 w-full cursor-pointer accent-brand-green"
          min="0"
          max="100"
          value={attempt.daylight}
          aria-valuetext={attempt.daylight + "% daylight"}
          onChange={(event) => changeDaylight(event.target.valueAsNumber)}
        />
      </div>

      <div className="space-y-3 md:col-start-2 md:row-start-2">
        <div
          aria-live="polite"
          className={on ? "rounded-xl bg-brand-primary-light p-3 text-sm text-brand-primary" : undefined}
        >
          {on && "Great job! A light sensor detects darkness and automatically switches on the street light."}
        </div>
        {relatedHref && (
          <Button variant="outline" href={relatedHref}>
            Explore Related Course
          </Button>
        )}
      </div>
    </div>
  );
}
