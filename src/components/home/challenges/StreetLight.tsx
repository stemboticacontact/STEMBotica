import { Lightbulb } from "lucide-react";
import { initial, adjust, lampOn, feedback } from "@/lib/streetLight";
import { Guide, type Props } from "./Activity";
import { StreetScene } from "./StreetScene";

export function StreetLight(props: Props) {
  const { attempt, save } = props;
  const s = adjust(initial(), attempt.daylight ?? 80);
  const on = lampOn(s);
  return (
    <>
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
        <label className="block text-sm font-semibold text-brand-primary">
          Daylight
          <input
            type="range"
            className="block h-11 w-full cursor-pointer accent-brand-green"
            min="0"
            max="100"
            value={s.daylight}
            aria-valuetext={s.daylight + "%"}
            onChange={(e) => {
              const daylight = e.target.valueAsNumber;
              save({ daylight, done: attempt.done || lampOn(adjust(s, daylight)) });
            }}
          />
        </label>
        <p className="text-xs leading-relaxed text-slate-600">
          Simulation · Daylight is an illustrative light level, not a raw sensor reading.
        </p>
      </div>
      <Guide
        {...props}
        feedback={
          on
            ? "Great job! You made the street light turn on automatically. A light sensor helps the system detect darkness and decide when the lamp should glow."
            : feedback(s)
        }
      />
    </>
  );
}
