import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { blankLabels, train, classify, samples, testFruit, type Label, type Fruit } from "@/lib/challenges";
import { Guide, type Props } from "./Activity";

function Picture({ fruit }: { fruit: Fruit }) {
  const { angle, scale, hue, length, bend } = fruit;
  const paint = `hsl(${hue} 78% ${hue > 40 && hue < 80 ? 51 : 42}%)`;
  return (
    <svg viewBox="0 0 100 94" className="mx-auto w-full max-w-24" aria-hidden="true">
      <ellipse cx="50" cy="83" rx="30" ry="5" fill="#163c3514" />
      <g transform={`translate(50 46) rotate(${angle}) scale(${scale}) translate(-50 -46)`}>
        {bend === 0 ? (
          <g transform={`translate(0 ${46 * (1 - length)}) scale(1 ${length})`}>
            <path d="M50 35q4-14-5-26" fill="none" stroke="#5d4021" strokeWidth="6" strokeLinecap="round" />
            <path d="M51 24Q54 4 77 9Q74 27 51 24" fill="#286947" />
            <path d="M50 30C20 11 4 48 29 78Q36 84 50 79Q69 87 78 68C95 28 71 17 50 30" fill={paint} />
            <path d="M75 33Q81 70 41 79Q71 92 81 57Q85 43 75 33" fill="#4f190036" />
            <path d="M29 37q-6 5-5 14" stroke="#fff9" strokeWidth="6" fill="none" strokeLinecap="round" />
          </g>
        ) : (
          <g transform={`translate(${50 * (1 - length / 2.4)} 0) scale(${length / 2.4} 1)`}>
            <path
              d={`M70 9l9-2 4 17C106 74 34 ${52 + 38 * bend} 7 60L8 54Q73 60 72 22Z`}
              fill={paint}
              stroke="#80531d"
              strokeWidth="2"
            />
            <path d="M13 59Q76 76 78 24" stroke="white" strokeOpacity=".4" strokeWidth="4" fill="none" />
            <path d="M69 10l11-3M8 54v7" stroke="#594320" strokeWidth="5" />
          </g>
        )}
      </g>
    </svg>
  );
}
const describe = (f: Fruit) =>
  `${f.hue > 340 || f.hue < 20 ? "Red" : f.hue > 80 ? "Green" : "Yellow"} ${f.bend ? "curved" : "round"} fruit`;
const categories: Label[] = ["Apple", "Banana"];
export default function Classifier(props: Props) {
  const { attempt, save } = props;
  const labels = attempt.labels ?? blankLabels();
  const [selected, select] = useState(0);
  const [training, setTraining] = useState(false);
  const timer = useRef<number>(0);
  useEffect(() => () => clearTimeout(timer.current), []);
  const previous = attempt.tested;
  const model = train(labels);
  const match = previous && classify(train(previous), testFruit);
  const same = previous?.every((l, i) => l === labels[i]);
  const [comparison, compare] = useState("");
  function assign(value: Label | null, index = selected) {
    if (training || !samples[index] || labels[index] === value) return;
    const next = labels.slice();
    next[index] = value;
    save({ labels: next, trained: false });
    compare("");
    const free = next.findIndex((l) => !l);
    if (free >= 0) select(free);
  }
  function test() {
    const prediction = classify(model, testFruit);
    if (!prediction) return;
    if (match && !same)
      compare(
        `Before: ${match.label}. Now: ${prediction.label}. ${prediction.label === match.label ? "The nearest example still has the same label." : "Your changes altered the nearest label."}`,
      );
    save({ tested: labels, done: attempt.done || Boolean(match && !same) });
  }
  const ready = attempt.trained && model.length > 0;
  return (
    <>
      <div className="min-w-0 space-y-3">
        <p className="text-sm font-semibold text-brand-primary">1. Select a fruit, then choose its label.</p>
        <div className="grid grid-cols-3 gap-2">
          {samples.map((f, i) => (
            <button
              key={i}
              draggable={!training}
              onDragStart={(e) => e.dataTransfer.setData("text/plain", String(i))}
              className="rounded-xl border border-slate-200 bg-[#f7f9f7] p-1 text-xs font-medium aria-pressed:border-brand-primary aria-pressed:ring-2 aria-pressed:ring-brand-primary"
              aria-label={`Example ${i + 1}, ${describe(f)}, ${labels[i] ?? "unlabelled"}`}
              aria-pressed={i === selected}
              onClick={() => select(i)}
            >
              <Picture fruit={f} />
              {i + 1} · {labels[i] ?? "Select"}
            </button>
          ))}
        </div>
        <p className="text-sm">Selected · Example {selected + 1}</p>
        <div className="grid grid-cols-2 gap-2">
          {categories.map((label) => (
            <button
              disabled={training}
              key={label}
              className="rounded-lg bg-brand-primary p-3 text-sm font-semibold text-white"
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                const value = e.dataTransfer.getData("text/plain");
                if (/^[0-5]$/.test(value)) assign(label, +value);
              }}
              onClick={() => assign(label)}
            >
              {label} ({labels.filter((l) => l === label).length})
            </button>
          ))}
        </div>
        <button
          className="min-h-10 text-sm font-semibold text-brand-green underline disabled:opacity-50"
          disabled={!labels[selected] || training}
          onClick={() => assign(null)}
        >
          Remove selected label
        </button>
      </div>
      <Guide
        {...props}
        feedback={
          training
            ? "Training on your labelled examples…"
            : same && match
              ? `${comparison} My prediction is ${match.label}. Example ${match.index + 1} was closest in colour, shape and curve. ${attempt.done ? "Well done! You compared two models. More examples can help, but their labels and variety matter." : "This is a green apple. Add a different example or correct a label, then train and test again."}`
              : ready
                ? "Ready! Test the unseen fruit."
                : previous
                  ? "Train again and compare the prediction."
                  : "Start with a red apple and a green banana. Give each category at least one example."
        }
      >
        <p className="text-sm">
          2. Train on your labels. This classification simulation compares colour and shape entirely in your
          browser.
        </p>
        <Button
          disabled={!model.length || training}
          onClick={() => {
            setTraining(true);
            timer.current = window.setTimeout(() => {
              save({ trained: true });
              setTraining(false);
            }, 450);
          }}
        >
          Train AI
        </Button>
        <div className="flex flex-wrap items-center gap-3 rounded-xl border border-slate-200 p-3">
          <div className="w-20" role="img" aria-label={describe(testFruit)}>
            <Picture fruit={testFruit} />
          </div>
          <div className="space-y-2">
            <p className="text-sm font-semibold">3. Unseen test fruit</p>
            <Button variant="outline" disabled={!ready || training} onClick={test}>
              Test Model
            </Button>
          </div>
        </div>
      </Guide>
    </>
  );
}
