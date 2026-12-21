"use client";
import { Button } from "@/components/ui/Button";
import { ArrowRight, Check, RotateCcw } from "lucide-react";
import { useRef, useState } from "react";

const steps = [
  ["Observe", "Identify the difficulty of judging distance while reversing a vehicle."],
  ["Imagine", "Think of a system that warns the driver about nearby obstacles."],
  ["Build", "Connect an ultrasonic sensor, Arduino and buzzer."],
  ["Test", "Move the obstacle closer to the car. Can you find the distance at which the warning activates?"],
  ["Improve", "Change the warning distance and buzzer pitch. How would you make the alert more useful?"],
];
const ink = "#183d35",
  cream = "#fffdfa",
  orange = "#f47719";
function Scene({ step, distance, active, pitch, limit }: { step: number; distance: number; active: boolean; pitch:number;limit:number }) {
  const wall = 268 + distance * 1.8;
  const color = active ? "#ba480b" : ink;
  return (
    <svg
      viewBox="0 0 560 342"
      role="img"
      aria-label={`A reversing car is ${distance} centimetres from a barrier. An ultrasonic sensor measures the gap. An Arduino compares the reading with the warning distance and controls a buzzer.`}
      className="w-full"
    >
      <defs>
        <pattern id="parking-grid" patternUnits="userSpaceOnUse" width="18" height="18">
          <circle cx="2" cy="2" r="1.2" fill="#c0d3c8" />
        </pattern>
        <pattern
          id="stripes"
          patternUnits="userSpaceOnUse"
          width="24"
          height="24"
          patternTransform="rotate(35)"
        >
          <path fill={orange} d="M0 0H12V24H0Z" />
        </pattern>
      </defs>
      <rect width="560" height="342" fill="url(#parking-grid)" />
      {step>=3&&<rect x="255" y="121" width={13+limit*1.8} height="45" fill="#ffdbac"/>}
      <g stroke={ink} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d="M18 167H542" stroke="#65917b" />
        <g fill={cream}>
          <path
            fill={orange}
            d="M24 144V119Q24 100 42 96L73 89L106 56Q112 48 132 48H190Q206 48 214 65L231 95L248 102V144Z"
          />
          <path fill="#c2e3e5" d="M87 91L115 62Q118 59 131 59H149V91ZM159 59H190Q201 59 205 69L215 91H159Z" />
          <path d="M150 92V132M165 102H178M36 126H236" strokeWidth="2" />
          <rect x="19" y="133" width="234" height="12" rx="5" fill="#d1ded9" />
          <rect x="231" y="106" width="17" height="13" rx="3" fill="#b23223" />
          <path d="M26 111H46L42 121H24Z" />
          {[71, 200].map((x) => (
            <g key={x}>
              <circle cx={x} cy="143" r="23" fill={ink} />
              <circle cx={x} cy="143" r="11" />
              <circle cx={x} cy="143" r="4" fill={ink} />
            </g>
          ))}
          <rect x="244" y="133" width="11" height="11" rx="3" fill="#61c0cd" />
        </g>
        <g transform={`translate(${wall} 0)`}>
          <rect x="0" y="61" width="30" height="99" rx="5" fill={cream} />
          <rect x="1" y="66" width="28" height="87" fill="url(#stripes)" stroke="none" />
          <rect x="-7" y="156" width="44" height="10" rx="3" fill={ink} />
        </g>
        <path stroke={color} strokeWidth="2" d={`M252 88V49M${wall} 52V49M252 49H${wall}`} />
        <circle cx="252" cy="49" r="3" fill={color} />
        <circle cx={wall} cy="49" r="3" fill={color} />
        {step > 0 && (
          <g stroke={active ? "#be490b" : "#237660"}>
            <path d="M265 129q8 10 0 20M274 122q13 17 0 34" />
            <path strokeDasharray="5 6" strokeWidth="2" d={`M286 139H${wall}`} />
          </g>
        )}
        <g opacity={step >= 2 ? 1 : 0.66}>
          <path strokeDasharray="4 6" strokeWidth="2" d="M250 146v40H103v39" />
          <path d="M158 244H221M158 260H221M350 252H442" stroke={active ? orange : ink} />
          <path d="M175 239l6 5-6 5m13 6-6 5 6 5M391 246l8 6-8 6" />
          <rect x="46" y="225" width="112" height="53" rx="6" fill="#288a9b" />
          {[75, 129].map((x) => (
            <g key={x}>
              <circle cx={x} cy="251" r="22" fill="#c4d7de" />
              <circle cx={x} cy="251" r="16" fill={ink} />
              <circle cx={x} cy="251" r="11" stroke="#62898c" strokeWidth="2" />
            </g>
          ))}
          <rect x="221" y="206" width="129" height="86" rx="8" fill="#177d92" />
          <rect x="212" y="221" width="33" height="25" fill="#dbe9e8" />
          <rect x="215" y="260" width="27" height="17" fill={ink} />
          <path d="M254 216h84M254 281h84" strokeWidth="9" />
          <path d="M254 216h84M254 281h84" stroke={cream} strokeWidth="2.5" strokeDasharray="1 6" />
          <rect x="270" y="250" width="61" height="17" rx="3" fill={ink} />
          <circle cx="258" cy="236" r="4" fill="#fdca53" stroke="none" />
          <g fill={ink}>
            <path d="M439 245V269A28 12 0 0 0 495 269V245Z" />
            <ellipse cx="467" cy="245" rx="28" ry="13" fill="#46615b" />
            <ellipse cx="467" cy="245" rx="7" ry="4" />
          </g>
          {active && <polyline stroke="#b3420a" strokeWidth="4" points={Array.from({length:121},(_,x)=>[407+x,206-13*Math.sin(x*pitch*Math.PI/18000)].join(",")).join(" ")}/>}
        </g>
      </g>
      <g fill={ink} textAnchor="middle" fontSize="21" fontWeight="600">
        <text x={(252 + wall) / 2} y="36" fill={color}>
          {distance} cm
        </text>
        <text x="105" y="318">
          Ultrasonic sensor
        </text>
        <text x="284" y="318">
          Arduino
        </text>
        <text x="467" y="318">
          Buzzer
        </text>
      </g>
    </svg>
  );
}
const defaults = { distance: 85, limit: 45, pitch: 1000 };

export default function Parking() {
  const [step, setStep] = useState(0);
  const [distance, setGap] = useState(defaults.distance);
  const [limit, setLimit] = useState(defaults.limit);
  const [pitch, setPitch] = useState(defaults.pitch);

  const [visited, setVisited] = useState<number[]>([]);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const last = step === steps.length - 1;

  function selectStep(next: number) {
    if (next === step) return;
    setVisited((previous) => (previous.includes(step) ? previous : [...previous, step]));
    setStep(next);
  }

  function advance() {
    if (last) {
      setVisited([]);
      setGap(defaults.distance);
      setLimit(defaults.limit);
      setPitch(defaults.pitch);
      setStep(0);
    } else {
      selectStep(step + 1);
    }
    buttons.current[last ? 0 : step + 1]?.focus();
  }

  const active = step >= 3 && distance <= limit;
  return (
    <div className="mt-8 grid items-center gap-6 lg:grid-cols-[.84fr_1.16fr] lg:gap-14">
      <div>
        <h3 className="mb-1 text-xl font-bold sm:text-2xl">Smart Parking Alert</h3>
        <p className="mb-4 text-sm text-slate-700">Select a step to explore the project.</p>
        <span id="visited-step" hidden>Previously visited</span>
        <span id="new-step" hidden>Not yet visited</span>
        <div role="group" aria-label="Learning steps" className="flex flex-wrap gap-2 lg:gap-3">
          {steps.map(([name], i) => (
            <button
              key={name}
              aria-pressed={step === i}
              aria-controls="step-description"
              ref={(button) => {
                buttons.current[i] = button;
              }}
              data-state={step === i ? "active" : visited.includes(i) ? "visited" : "upcoming"}
              aria-describedby={step === i ? undefined : visited.includes(i) ? "visited-step" : "new-step"}
              onClick={() => selectStep(i)}
              className="relative scroll-mt-32 data-[state=visited]:bg-brand-primary-light data-[state=visited]:border-brand-green min-h-11 cursor-pointer rounded-full border border-brand-secondary px-3.5 text-sm font-semibold hover:border-brand-green aria-pressed:border-brand-primary aria-pressed:bg-brand-primary aria-pressed:text-white"
            >
              {step !== i && visited.includes(i) && (
                <Check
                  size={16}
                  aria-hidden
                  className="absolute -top-1 -right-1 rounded-full bg-brand-primary p-0.5 text-white"
                />
              )}
              {name}
            </button>
          ))}
        </div>
        <p
          id="step-description"
          aria-live="polite"
          className="mt-5 min-h-16 border-l-4 border-brand-accent pl-4 text-base leading-relaxed sm:text-lg"
        >
          {steps[step][1]}
        </p>
        {step >= 3 && (
          <Slider label="Obstacle distance" value={distance} onChange={setGap} min={15} max={130} unit="cm" />
        )}
        {step === 4 && (
          <>
            <Slider label="Warning distance" value={limit} onChange={setLimit} min={15} max={100} unit="cm" />
            <Slider
              label="Buzzer frequency"
              value={pitch}
              onChange={setPitch}
              min={300}
              max={2400}
              unit="Hz"
              increment={100}
            />
            <p className="mt-3 text-sm leading-relaxed text-slate-700">
              Frequency is the number of vibrations per second, measured in hertz (Hz). More vibrations mean a
              higher pitch. The wave shows the change without playing sound.
            </p>
          </>
        )}
        <Button type="button" className="mt-5" onClick={advance}>
          {last ? (
            <>
              Start Again <RotateCcw size={17} aria-hidden />
            </>
          ) : (
            <>
              Next Step <ArrowRight size={17} aria-hidden />
            </>
          )}
        </Button>
      </div>
      <figure className="overflow-hidden rounded-3xl border border-brand-secondary/60 bg-[#eff5ee]">
        <Scene step={step} distance={distance} active={active} pitch={pitch} limit={limit} />
        <figcaption
          aria-live="polite"
          aria-atomic="true"
          className="flex min-h-14 flex-wrap items-center justify-between gap-x-3 gap-y-1 bg-brand-primary px-5 py-3 text-sm font-medium text-white"
        >
          {step < 3 ? (
            <span>
              {["Can you judge the gap?", "An echo reveals the distance.", "Sensor → Arduino → buzzer"][step]}
            </span>
          ) : (
            <>
              <span>Alert at {limit} cm or less</span>
              <span className="flex items-center gap-2">
                <span className={`size-3 rounded-full ${active ? "bg-orange-400" : "bg-brand-secondary"}`} />
                Buzzer {active ? `on · ${pitch} Hz` : "off"}
              </span>
            </>
          )}
        </figcaption>
      </figure>
    </div>
  );
}
function Slider({
  label,
  value,
  onChange,
  min,
  max,
  unit,
  increment = 5,
}: {
  label: string;
  value: number;
  onChange: (n: number) => void;
  min: number;
  max: number;
  unit: string;
  increment?: number;
}) {
  return (
    <label className="mt-4 block text-sm font-medium">
      {label}
      <span aria-hidden className="float-right font-bold">
        {value} {unit}
      </span>
      <input
        type="range"
        className="block h-10 w-full cursor-pointer accent-brand-green"
        value={value}
        min={min}
        max={max}
        step={increment}
        aria-valuetext={`${value} ${unit}`}
        onChange={(event) => onChange(event.target.valueAsNumber)}
      />
    </label>
  );
}
