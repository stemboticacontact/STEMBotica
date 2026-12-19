import { useEffect, useRef, useState } from "react";
import {
  ArrowUp,
  ArrowDown,
  ArrowRight,
  BatteryCharging,
  CornerUpLeft,
  CornerUpRight,
  MoveUp,
  Box,
  Lightbulb,
  Play,
  Undo2,
} from "lucide-react";
import {
  commands,
  directions,
  execute,
  maxCommands,
  obstacles,
  start,
  station,
  type Command,
} from "@/lib/challenges";
import { Button } from "@/components/ui/Button";
import { Guide, type Props } from "./Activity";

const messages = {
  obstacle: "Your robot reached an obstacle. Try changing the direction before moving forward.",
  edge: "Your robot has reached the edge. Try another direction.",
  short: "You're getting closer! Add or change a command to reach the charging station.",
  success:
    "Mission accomplished! You created an algorithm and programmed the robot to reach its destination.",
};
const icons = [MoveUp, CornerUpLeft, CornerUpRight];
const control =
  "min-h-11 rounded-lg border border-brand-secondary px-2 text-sm font-semibold text-brand-primary hover:bg-brand-primary-light disabled:opacity-50";
export default function Robot(props: Props) {
  const { attempt, save } = props;
  const program = attempt.program ?? [];
  const [count, repeat] = useState(1);
  const [hint, showHint] = useState(false);
  const [frame, setFrame] = useState(0);
  const [running, run] = useState(false);
  const [finished, finish] = useState(false);
  const history = useRef<Command[][]>([]);
  const board = useRef<HTMLDivElement>(null);
  const timer = useRef<number>(0);
  useEffect(() => () => clearInterval(timer.current), []);
  const { frames, result, index } = execute(program);
  const { cell, direction, index: active } = frames[frame] ?? frames[0];
  const path = frames.slice(0, frame + 1).map((f) => f.cell);
  const status = `Row ${1 + Math.floor(cell / 5)}, column ${1 + (cell % 5)} · Facing ${directions[direction]}`;
  function reset() {
    clearInterval(timer.current);
    run(false);
    finish(false);
    setFrame(0);
  }
  function edit(next: Command[], undo = false) {
    reset();
    if (!undo) history.current = [...history.current.slice(-31), program];
    save({ program: next });
  }
  function play() {
    reset();
    if (board.current && board.current.getBoundingClientRect().top < 70)
      board.current.scrollIntoView({ block: "start", behavior: "instant" });
    run(true);
    let i = 0;
    const delay = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 90 : 420;
    timer.current = window.setInterval(() => {
      if (++i < frames.length) {
        setFrame(i);
        return;
      }
      clearInterval(timer.current);
      run(false);
      finish(true);
      if (result === "success") save({ done: true });
    }, delay);
  }
  const limit = program.length >= maxCommands;
  return (
    <>
      <div className="min-w-0">
        <div
          ref={board}
          className="relative scroll-mt-24 mx-auto grid aspect-square max-w-[23rem] grid-cols-5 gap-1 rounded-2xl bg-[#d4e5df] p-1.5"
          role="img"
          aria-label={`5 by 5 board. ${status}. Start at bottom left. Charger at top right. Obstacles at ${obstacles.map((c) => `row ${1 + Math.floor(c / 5)} column ${1 + (c % 5)}`).join(", ")}.`}
        >
          {Array.from({ length: 25 }, (_, i) => {
            const blocked = obstacles.includes(i);
            return (
              <div
                key={i}
                className={`relative grid place-items-center rounded-lg ${blocked ? "bg-[#49675e] text-white" : i === station ? "bg-[#ffe6bd] text-[#8e390d]" : path.includes(i) ? "bg-[#c2e9ce] text-brand-primary" : "bg-[#f8fbf8]"}`}
              >
                {blocked ? (
                  <Box className="size-3/5" />
                ) : i === station ? (
                  <BatteryCharging className="size-3/5" />
                ) : i === start ? (
                  <span className="self-end text-[10px] font-bold">START</span>
                ) : path.includes(i) ? (
                  <span className="size-2 rounded-full bg-brand-green" />
                ) : null}
              </div>
            );
          })}
          <div className="pointer-events-none absolute inset-1">
            <div
              className="grid h-1/5 w-1/5 place-items-center motion-safe:transition-transform motion-safe:duration-300"
              style={{ transform: `translate(${(cell % 5) * 100}%,${Math.floor(cell / 5) * 100}%)` }}
            >
              <svg viewBox="0 0 60 60" className="w-[85%]" aria-hidden="true">
                <path stroke="#183d35" strokeWidth="4" d="M30 14V5M8 25v14m44-14v14" />
                <circle cx="30" cy="6" r="4" fill="#f47719" />
                <rect
                  x="10"
                  y="13"
                  width="40"
                  height="35"
                  rx="12"
                  fill="#08739a"
                  stroke="#133f51"
                  strokeWidth="2"
                />
                <rect x="15" y="19" width="30" height="21" rx="8" fill="#d0f5fb" />
                <path
                  d="M23 25v4m14-4v4m-11 5q4 3 8 0"
                  fill="none"
                  stroke="#183d35"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
              <ArrowRight
                className="absolute right-0 top-0 size-[34%] rounded-full bg-[#b84b0b] text-white"
                strokeWidth={3}
                style={{ transform: `rotate(${direction * 90}deg)` }}
              />
            </div>
          </div>
        </div>
        <p className="my-3 text-center text-xs font-semibold">{status}</p>
        {finished && (
          <p
            aria-hidden="true"
            className="mb-2 text-center text-sm font-semibold text-brand-primary lg:hidden"
          >
            {result === "success"
              ? "Charger reached!"
              : result === "short"
                ? "Program ended before the charger."
                : `Stopped at the ${result} on command ${index + 1}.`}
          </p>
        )}
        <div className="grid grid-cols-3 gap-2">
          {commands.map((action, i) => {
            const Icon = icons[i];
            return (
              <button
                key={action}
                disabled={running || limit}
                className={control + " py-2"}
                onClick={() => {
                  edit([...program, { action, count }]);
                  repeat(1);
                }}
              >
                <Icon size={18} className="mx-auto mb-1" />
                {action}
              </button>
            );
          })}
        </div>
        <label className="mt-2 flex flex-wrap items-center gap-2 text-sm font-medium">
          Repeat next command
          <select
            disabled={running}
            value={count}
            onChange={(e) => repeat(+e.target.value)}
            className="min-h-11 rounded-lg border px-3"
          >
            {[1, 2, 3, 4].map((n) => (
              <option key={n} value={n}>
                {n}×
              </option>
            ))}
          </select>
        </label>
      </div>
      <Guide
        {...props}
        feedback={
          running
            ? `Running command ${active + 1 || 1} · ${status}`
            : finished
              ? messages[result]
              : limit
                ? "Program full. Undo or clear a command before adding another."
                : "Add commands, then press Run. A turn changes direction without moving."
        }
      >
        <div className="rounded-xl border border-slate-200 p-3">
          <div className="flex flex-wrap items-center justify-between gap-1 text-sm font-semibold">
            Program · {program.length}/{maxCommands}
            <button
              className="inline-flex min-h-10 items-center gap-1 text-brand-green"
              aria-expanded={hint}
              onClick={() => showHint(!hint)}
            >
              <Lightbulb size={16} />
              Hint
            </button>
          </div>
          {hint && (
            <p className="mb-2 text-sm">
              Look for a clear column up the middle. Which way should you turn to face north?
            </p>
          )}
          <ol className="relative max-h-44 overflow-auto">
            {program.map((c, i) => (
              <li
                key={i}
                ref={(node) => {
                  if (node && running && active === i) node.parentElement!.scrollTop = node.offsetTop - 48;
                }}
                className={`flex items-center gap-1 rounded-lg px-1 text-sm ${running && i === active ? "bg-amber-100" : finished && index === i && result !== "success" ? "bg-red-100" : ""}`}
              >
                <span className="flex-1">
                  {i + 1}. {c.action} ×{c.count}
                </span>
                {[-1, 1].map((d) => (
                  <button
                    key={d}
                    disabled={running || !program[i + d]}
                    className="grid size-9 place-items-center disabled:opacity-30"
                    aria-label={`Move command ${i + 1} ${d === 1 ? "down" : "up"}`}
                    onClick={() => {
                      const next = program.slice();
                      next[i] = program[i + d];
                      next[i + d] = c;
                      edit(next);
                    }}
                  >
                    {d === 1 ? <ArrowDown size={16} /> : <ArrowUp size={16} />}
                  </button>
                ))}
              </li>
            ))}
          </ol>
          <div className="mt-2 flex flex-wrap gap-3 text-sm font-medium text-brand-green">
            <button
              className="flex min-h-10 items-center gap-1 disabled:opacity-50"
              disabled={running || (!history.current.length && !program.length)}
              onClick={() => edit(history.current.pop() ?? program.slice(0, -1), true)}
            >
              <Undo2 size={16} />
              Undo
            </button>
            <button
              disabled={running || !program.length}
              className="min-h-10 disabled:opacity-50"
              onClick={() => edit([])}
            >
              Clear Commands
            </button>
          </div>
          <div className="flex gap-2">
            <Button onClick={play} disabled={!program.length || running}>
              <Play size={16} />
              Run
            </Button>
            <Button onClick={reset} variant="outline">
              Reset
            </Button>
          </div>
        </div>
      </Guide>
    </>
  );
}
