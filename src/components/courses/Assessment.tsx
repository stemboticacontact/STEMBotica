"use client";
import { useEffect, useState } from "react";
import { useLearning } from "@/lib/useLearning";
import { questionsFor, questionsForModuleCount } from "@/data/assessments";

export function Assessment({
  slug,
  title,
  moduleIndex,
}: {
  slug: string;
  title: string;
  moduleIndex?: number;
}) {
  const [open, setOpen] = useState(false);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [score, setScore] = useState<number | null>(null);
  const { eligible, activitiesDone } = useLearning(slug);
  const final = moduleIndex === undefined;
  const questions = questionsFor(slug, moduleIndex);
  const pass = Math.ceil(questions.length * 0.7);
  const key = "stembotica-assessment-v1-" + slug;
  const [progress, setProgress] = useState<Record<string, number>>({});
  const [storageNotice, setStorageNotice] = useState("");
  const moduleCount = questionsForModuleCount(slug);
  useEffect(() => {
    function refresh() {
      try {
        setProgress(JSON.parse(localStorage.getItem(key) || "{}") || {});
      } catch {
        setStorageNotice("Browser storage is unavailable for assessment progress.");
      }
    }
    refresh();
    window.addEventListener("assessment-updated", refresh);
    return () => window.removeEventListener("assessment-updated", refresh);
  }, [key]);
  const completed = Array.from({ length: moduleCount }, (_, i) => i).filter(
    (i) => typeof progress[i] === "number",
  ).length;
  function grade() {
    const result = questions.filter((question, i) => question.answer === answers[i]).length;
    setScore(result);
    const part = final ? "final" : String(moduleIndex);
    try {
      const current = JSON.parse(localStorage.getItem(key) || "{}") || {};
      current[part] = Math.max(current[part] ?? 0, result);
      localStorage.setItem(key, JSON.stringify(current));
      window.dispatchEvent(new Event("assessment-updated"));
    } catch {
      setStorageNotice("This attempt could not be saved in the browser.");
    }
  }
  return (
    <div className="space-y-4 rounded-xl border border-brand-primary/20 bg-white p-4">
      <button
        className="font-bold text-brand-primary underline"
        disabled={final && completed < moduleCount}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {final ? "Final assessment · 35 questions" : "Module knowledge check · 5 questions"}
      </button>
      {final && (
        <p className="text-sm">
          {completed} of {moduleCount} module checks completed. Complete all checks to unlock the final
          assessment.
        </p>
      )}
      {final && !activitiesDone && (
        <p>
          Complete the required practice and independent challenge for the sample certificate. Kit purchases
          never count as progress.
        </p>
      )}
      {storageNotice && <p role="status">{storageNotice}</p>}
      {final && eligible && progress.final >= pass && (
        <div className="rounded-xl border-2 border-brand-green p-6">
          <strong>Certificate of completion · Preview</strong>
          <p>{title}</p>
          <p>Best score: {progress.final} / 35</p>
        </div>
      )}
      {open && (
        <>
          <p className="text-sm">
            {final
              ? `Score at least ${pass} out of ${questions.length} (70% or higher) for a preview certificate. You may retry.`
              : "Choose one answer per question, then check your score."}
          </p>
          {score === null ? (
            <form
              onSubmit={(event) => {
                event.preventDefault();
                grade();
              }}
            >
              {questions.map((q, i) => (
                <fieldset key={q.prompt} className="mb-4 border-t py-3">
                  <legend className="font-semibold">
                    {i + 1}. {q.prompt}
                  </legend>
                  {q.options.map((option) => (
                    <label key={option} className="block py-1">
                      <input
                        required
                        type="radio"
                        className="mr-2"
                        name={`q-${i}`}
                        checked={answers[i] === option}
                        onChange={() => setAnswers({ ...answers, [i]: option })}
                      />
                      {option}
                    </label>
                  ))}
                </fieldset>
              ))}
              <button className="rounded-lg bg-brand-primary px-4 py-2 text-white">Check score</button>
            </form>
          ) : (
            <div role="status">
              <strong>
                Score: {score} / {questions.length}
              </strong>
              <details className="my-3">
                <summary className="cursor-pointer font-semibold">Review your answers</summary>
                <ol className="mt-3 space-y-3">
                  {questions.map((q, i) => (
                    <li key={q.prompt}>
                      <strong>
                        {i + 1}. {answers[i] === q.answer ? "Correct" : "Review"}
                      </strong>
                      <p>Your answer: {answers[i]}</p>
                      <p>{q.explanation}</p>
                    </li>
                  ))}
                </ol>
              </details>
              <button
                className="ml-3 underline"
                onClick={() => {
                  setScore(null);
                  setAnswers({});
                }}
              >
                Try again
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
