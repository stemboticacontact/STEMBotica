import type { ComponentType } from "react";
import type { LucideIcon } from "lucide-react";
import type { Command, Labels } from "@/lib/challenges";
import { Button } from "@/components/ui/Button";

export interface Attempt {
  done?: boolean;
  daylight?: number;
  program?: Command[];
  labels?: Labels;
  trained?: boolean;
  tested?: Labels;
}
export interface Activity {
  id: string;
  version: number;
  shortTitle: string;
  title: string;
  category: string;
  instructions: string;
  outcomes: string[];
  difficulty: string;
  relatedCourseIds: string[];
  icon: LucideIcon;
  component: ComponentType<Props>;
  published: boolean;
  active: boolean;
  displayOrder: number;
}
export interface Props {
  item: Activity;
  attempt: Attempt;
  save: (change: Attempt) => void;
  retry: () => void;
  next: () => void;
  related?: string;
}
export function Guide({
  item,
  attempt,
  retry,
  next,
  related,
  feedback,
  children,
}: Props & { feedback: string; children?: React.ReactNode }) {
  const ai = item.id === "ai";
  return (
    <div className="contents md:block min-w-0 md:space-y-3 text-sm leading-relaxed text-slate-700 sm:text-base">
      <div className="order-first space-y-1 md:order-none">
        <p className="text-xs font-bold uppercase tracking-wide text-brand-green">
          {item.category} · {item.difficulty}
        </p>
        <h3 className="text-lg font-bold leading-snug text-slate-900 sm:text-xl">{item.title}</h3>
        <p>{item.instructions}</p>
      </div>
      <div className="min-w-0 space-y-3">
        {children}
        <p
          role="status"
          className="rounded-xl bg-brand-primary-light p-3 text-sm font-medium text-brand-primary"
        >
          {feedback}
        </p>
        {attempt.done && (
          <p className="text-sm">
            <strong>Concepts explored</strong> · {item.outcomes.join(" · ")}
          </p>
        )}
        <div className="flex flex-wrap items-center gap-3">
          {attempt.done && <Button onClick={next}>Try another activity</Button>}
          <button className="min-h-11 px-2 font-semibold text-brand-green underline" onClick={retry}>
            {ai ? "Train Again" : "Try Again"}
          </button>
          {attempt.done && related && (
            <Button variant="outline" href={related} size="sm">
              Explore Related Course
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
