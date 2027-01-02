"use client";

import { useRef, useState } from "react";
import { ClipboardCheck } from "lucide-react";
import { Modal } from "../ui/Modal";
import { assessmentScore, correctAnswer, type Assessment, type Result } from "./assessment-data";

const control =
  "min-h-11 rounded-lg border border-brand-primary/20 px-3 text-sm font-semibold hover:bg-brand-primary-light disabled:opacity-50";
const action =
  "min-h-11 rounded-lg bg-brand-primary px-4 text-sm font-semibold text-white hover:bg-[#245647]";

export function AssessmentPanel({
  assessment,
  result,
  onSubmit,
  onContinue,
}: {
  assessment: Assessment;
  result?: Result;
  onSubmit: (score: number) => void;
  onContinue?: () => void;
}) {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number[]>>({});
  const [checked, setChecked] = useState(false);
  const [confirmation, confirm] = useState(false);
  const [review, setReview] = useState(!!result);
  const [warning, warn] = useState("");
  const questionFocus = useRef<HTMLLegendElement>(null);
  const resultFocus = useRef<HTMLHeadingElement>(null);
  const total = assessment.questions.length;
  const question = assessment.questions[index];
  const answer = answers[index] ?? [];
  const answered = Object.values(answers).filter((value) => value.length > 0).length;
  const isKnowledge = assessment.id === "knowledge";
  const passed = !!result && result.last >= assessment.passingMark;
  const passedPreviously = !!result && result.best >= assessment.passingMark;
  const remaining =
    assessment.attemptLimit === undefined ? undefined : assessment.attemptLimit - (result?.attempts ?? 0);
  function move(to: number) {
    setIndex(to);
    setChecked(false);
    warn("");
    requestAnimationFrame(() => questionFocus.current?.focus());
  }
  function choose(option: number) {
    const next =
      question.type !== "multiple"
        ? [option]
        : answer.includes(option)
          ? answer.filter((value) => value !== option)
          : [...answer, option];
    setAnswers({ ...answers, [index]: next });
    setChecked(false);
    warn("");
  }
  function submit() {
    onSubmit(assessmentScore(assessment, answers));
    confirm(false);
    setReview(true);
    requestAnimationFrame(() => resultFocus.current?.focus());
  }

  return (
    <section
      className="space-y-4 rounded-xl border border-brand-primary/15 bg-[#f8fbf7] p-3.5 sm:p-5"
      aria-label={assessment.title}
    >
      <header>
        <h3 className="flex gap-2 text-lg font-semibold">
          <ClipboardCheck size={21} aria-hidden className="mt-0.5 shrink-0" />
          {assessment.title}
        </h3>
        <p className="mt-1 text-sm text-slate-600">
          Pass mark {assessment.passingMark}% · Untimed
          {remaining === undefined ? "" : " · " + Math.max(0, remaining) + " attempts remaining"}
        </p>
      </header>
      {review && result ? (
        <>
          <h4 ref={resultFocus} tabIndex={-1} className="text-xl font-semibold">
            {result.last}% · {passed ? "Passed" : "Not passed"}
          </h4>
          <p className="text-sm text-slate-700">
            {passed ? "You met the pass mark." : "This attempt did not meet the pass mark."} Best score{" "}
            {result.best}%.
          </p>
          {!passed && passedPreviously && (
            <p className="text-sm">Your earlier pass still counts toward course completion.</p>
          )}
          <div className="flex flex-wrap gap-2">
            {(remaining === undefined || remaining > 0) && (
              <button
                className={control}
                onClick={() => {
                  setAnswers({});
                  setReview(false);
                  move(0);
                }}
              >
                Retake Assessment
              </button>
            )}
            {passedPreviously && onContinue && (
              <button className={action} onClick={onContinue}>
                Continue
              </button>
            )}
          </div>
        </>
      ) : (
        <>
          {total > 1 && (
            <nav aria-label="Question navigation" className="flex flex-wrap gap-2">
              {assessment.questions.map((_, i) => (
                <button
                  key={i}
                  className={
                    control + " min-w-11 aria-[current=step]:bg-brand-primary aria-[current=step]:text-white"
                  }
                  onClick={() => move(i)}
                  aria-current={index === i ? "step" : undefined}
                  aria-label={"Question " + (i + 1) + (answers[i]?.length ? ", answered" : ", unanswered")}
                >
                  {i + 1}
                  {answers[i]?.length ? " ✓" : ""}
                </button>
              ))}
            </nav>
          )}
          <p className="text-sm font-medium text-slate-600" aria-live="polite">
            Question {index + 1} of {total} · {answered} answered
          </p>
          <fieldset className="space-y-2">
            <legend ref={questionFocus} tabIndex={-1} className="mb-2 font-semibold">
              {question.prompt}
            </legend>
            {question.type === "multiple" && <p className="text-xs text-slate-600">Select all that apply.</p>}
            {question.options.map((label, option) => (
              <label
                key={label}
                className="flex min-h-11 items-center gap-3 rounded-lg border border-brand-primary/15 bg-white p-2.5 text-sm has-checked:border-brand-primary has-checked:bg-brand-primary-light has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand-primary"
              >
                <input
                  className="size-4 shrink-0 accent-[#183d35]"
                  type={question.type === "multiple" ? "checkbox" : "radio"}
                  name={assessment.id + "-" + index}
                  checked={answer.includes(option)}
                  onChange={() => choose(option)}
                />
                {label}
              </label>
            ))}
          </fieldset>
          {checked && (
            <p role="status" className="rounded-lg bg-white p-3 text-sm">
              <strong>{correctAnswer(question, answer) ? "Correct. " : "Not quite. "}</strong>
              {question.explanation}
            </p>
          )}
          {warning && (
            <p role="alert" className="text-sm font-medium text-red-800">
              {warning}
            </p>
          )}
          <div className="flex flex-wrap gap-2">
            {index > 0 && (
              <button className={control} onClick={() => move(index - 1)}>
                Previous Question
              </button>
            )}
            {index < total - 1 && (
              <button className={control} onClick={() => move(index + 1)}>
                Next Question
              </button>
            )}
            {isKnowledge ? (
              <button
                className={action}
                onClick={() => {
                  if (!answer.length) {
                    warn("Choose an answer first.");
                    return;
                  }
                  setChecked(true);
                  onSubmit(assessmentScore(assessment, answers));
                }}
              >
                Check Answer
              </button>
            ) : (
              <button className={action} onClick={() => confirm(true)}>
                Submit Assessment
              </button>
            )}
          </div>
        </>
      )}
      {confirmation && (
        <Modal label="Submit assessment?" close={() => confirm(false)}>
          <p className="mb-4 text-sm">
            {answered < total
              ? total - answered + " unanswered. Unanswered questions receive zero credit."
              : "You have answered every question."}{" "}
            Your score will appear after submission.
          </p>
          <div className="flex flex-wrap gap-2">
            <button autoFocus className={control} onClick={() => confirm(false)}>
              Keep Reviewing
            </button>
            <button className={action} onClick={submit}>
              Confirm Submission
            </button>
          </div>
        </Modal>
      )}
    </section>
  );
}
