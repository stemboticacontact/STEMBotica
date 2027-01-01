import Image from "next/image";
import { useState } from "react";
import { ExternalLink } from "lucide-react";
import {
  caption,
  downloadBytes,
  Empty,
  heading,
  panel,
  primary,
  secondary,
} from "../ui";
import { asset, kitOptions } from "./fixtures";
import {
  allowedMethods,
  certificateEligible,
  completeLesson,
  isAssessment,
  isPractical,
  platforms,
  submitAssessment,
  type Content,
  type LearningRecord,
  type Lesson,
  type Resource,
} from "./model";

export function PublicPreview({ content }: { content: Content }) {
  return (
    <section aria-label="Public course page preview" className="space-y-4">
      <div className={panel + " grid gap-5 lg:grid-cols-2"}>
        <div className="space-y-3">
          <p className={caption}>
            {[content.category, content.difficulty, content.duration]
              .filter(Boolean)
              .join(" · ")}
          </p>
          <h2 className="break-words text-2xl font-bold sm:text-3xl">
            {content.title || "Untitled course"}
          </h2>
          <p className="whitespace-pre-wrap break-words text-sm leading-relaxed">
            {content.description}
          </p>
          <p className={caption}>
            {content.certificate
              ? "Certificate available on completion of the configured requirements."
              : "No completion certificate configured."}
          </p>
          <button type="button" className={primary} disabled>
            Enrolment unavailable in preview
          </button>
        </div>
        {content.overview ? (
          <video
            controls
            preload="none"
            className="w-full self-start rounded-xl bg-slate-950"
            poster={
              content.thumbnail
                ? asset("images", content.thumbnail + "-v2.webp")
                : undefined
            }
            src={asset("videos", content.overview + ".mp4")}
          />
        ) : (
          content.thumbnail && (
            <Image
              alt=""
              className="h-auto w-full rounded-xl"
              width={640}
              height={360}
              src={asset("images", content.thumbnail + "-v2.webp")}
            />
          )
        )}
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <section className={panel}>
          <h3 className={heading}>Learning outcomes</h3>
          <p className={caption + " mt-2 whitespace-pre-wrap break-words"}>
            {content.outcomes || "No outcomes yet."}
          </p>
        </section>
        <section className={panel}>
          <h3 className={heading}>Prerequisites and equipment</h3>
          <p className={caption + " mt-2 whitespace-pre-wrap break-words"}>
            {content.prerequisites || "No prerequisites listed."}
          </p>
          <KitList values={content.kits} />
        </section>
      </div>
      <section className={panel + " space-y-2"}>
        <h3 className={heading}>Curriculum overview</h3>
        {content.modules.map((module) => (
          <details
            key={module.id}
            className="rounded-lg border border-brand-primary/15 px-3 py-2"
          >
            <summary className="cursor-pointer font-semibold">
              {module.title || "Untitled module"} · {module.lessons.length}{" "}
              lessons
            </summary>
            <ul className="mt-2 space-y-1 text-sm">
              {module.lessons.map((lesson) => (
                <li className="break-words" key={lesson.id}>
                  {lesson.title || "Untitled lesson"} · {lesson.kind}
                </li>
              ))}
            </ul>
          </details>
        ))}
        {!content.modules.length && <p className={caption}>No modules yet.</p>}
      </section>
    </section>
  );
}

function KitList({ values }: { values: string[] }) {
  return values.length ? (
    <div className={caption + " mt-2"}>
      <p>Compatible kits · Equivalent parts are welcome.</p>
      <ul className="list-disc pl-5">
        {kitOptions
          .filter(([id]) => values.includes(id))
          .map(([id, label]) => (
            <li key={id}>{label}</li>
          ))}
      </ul>
    </div>
  ) : null;
}

function Resources({ resources }: { resources: Resource[] }) {
  if (!resources.length) return null;
  return (
    <section className={panel + " space-y-2"}>
      <h3 className={heading}>Learning resources</h3>
      {resources.map((item) => {
        const link = platforms.find(([id]) => id === item.link);
        return (
          <article
            key={item.id}
            className="space-y-2 rounded-lg border border-brand-primary/15 p-3"
          >
            <h4 className="break-words text-sm font-semibold">
              {item.title || "Untitled resource"} · {item.kind}
            </h4>
            {item.kind === "Code" && item.content && (
              <pre className="overflow-auto whitespace-pre-wrap break-words rounded-lg bg-brand-primary-light p-2 text-xs">
                <code>{item.content}</code>
              </pre>
            )}
            <div className="flex flex-wrap gap-2">
              {item.content && (
                <button
                  className={secondary}
                  onClick={() =>
                    downloadBytes(
                      item.content,
                      "stembotica-sample-" +
                        item.kind.toLowerCase().replaceAll(" ", "-") +
                        ".txt",
                      "text/plain;charset=utf-8",
                    )
                  }
                >
                  Download sample
                </button>
              )}
              {link && (
                <a
                  href={link[2]}
                  className={secondary}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {link[1]} <ExternalLink size={16} aria-hidden />
                </a>
              )}
            </div>
          </article>
        );
      })}
    </section>
  );
}

function AssessmentPreview({
  lesson,
  record,
  save,
}: {
  lesson: Lesson;
  record: LearningRecord;
  save: (record: LearningRecord) => void;
}) {
  const [selections, setSelections] = useState<Record<string, number[]>>({});
  const [feedback, setFeedback] = useState("");
  const config = lesson.assessment;
  const score = record.scores[lesson.id];
  const remaining =
    (config.retakes ? config.attempts : 1) - (score?.attempts ?? 0);
  return (
    <section className="space-y-3">
      <p className={caption}>
        Passing score {config.passing}% · {Math.max(0, remaining)} attempts
        remaining
      </p>
      {score && (
        <p className={caption} role="status">
          Last score {score.last}% · Best score {score.best}% ·{" "}
          {score.best >= config.passing ? "Passed" : "Not yet passed"}
        </p>
      )}
      {config.questions.map((question) => (
        <fieldset
          key={question.id}
          disabled={remaining <= 0}
          className="space-y-1 rounded-xl border border-brand-primary/15 px-3 pb-2 disabled:opacity-70"
        >
          <legend className="px-1 text-sm font-semibold">
            {question.prompt || "Untitled question"} · {question.marks} points
          </legend>
          {question.options.map((option, index) => (
            <label
              className="flex min-h-10 items-center gap-2 text-sm"
              key={index}
            >
              <input
                type={
                  question.type === "Multiple select" ? "checkbox" : "radio"
                }
                name={question.id}
                className="accent-[#17463a]"
                checked={(selections[question.id] ?? []).includes(index)}
                onChange={(event) => {
                  const previous = selections[question.id] ?? [];
                  const next =
                    question.type !== "Multiple select"
                      ? [index]
                      : event.target.checked
                        ? [...previous, index]
                        : previous.filter((item) => item !== index);
                  setSelections({ ...selections, [question.id]: next });
                  setFeedback("");
                }}
              />
              {option || "Untitled option"}
            </label>
          ))}
          {score && question.explanation && (
            <details className={caption}>
              <summary className="cursor-pointer">Explanation</summary>
              {question.explanation}
            </details>
          )}
        </fieldset>
      ))}
      {feedback && (
        <p role="alert" className="text-sm text-red-800">
          {feedback}
        </p>
      )}
      <button
        className={primary}
        disabled={remaining <= 0 || !config.questions.length}
        onClick={() => {
          if (
            config.passing < 1 ||
            config.passing > 100 ||
            config.questions.some((question) => !question.answers.length)
          ) {
            setFeedback("Complete the question configuration before testing.");
            return;
          }
          const updated = submitAssessment(record, lesson, selections);
          if (updated === record) {
            setFeedback("Answer every question before submitting.");
            return;
          }
          save(updated);
          setSelections({});
          setFeedback("");
        }}
      >
        Submit preview attempt
      </button>
    </section>
  );
}

function PracticalPreview({
  lesson,
  finish,
}: {
  lesson: Lesson;
  finish: () => void;
}) {
  const values = lesson.practical;
  const methods = allowedMethods(values);
  const [method, setMethod] = useState(methods[0]);
  return (
    <section className="space-y-3">
      {methods.length > 1 && (
        <div className="flex flex-wrap gap-2">
          {methods.map((value) => (
            <button
              key={value}
              className={secondary + " aria-pressed:bg-brand-primary-light"}
              aria-pressed={value === method}
              onClick={() => setMethod(value)}
            >
              {value} method
            </button>
          ))}
        </div>
      )}
      {methods.length > 1 && (
        <p className={caption}>
          Either method completes the same practical outcome.
        </p>
      )}
      <dl className="space-y-3 whitespace-pre-wrap break-words text-sm">
        {[
          [
            method === "Virtual" ? "Software" : "Components",
            method === "Virtual" ? values.software : values.components,
          ],
          [
            "Instructions",
            method === "Virtual" ? values.virtual : values.hardware,
          ],
          ["Safety", method === "Hardware" ? values.safety : ""],
          ["Testing", values.testing],
          ["Troubleshooting", values.troubleshooting],
        ]
          .filter(([, value]) => value)
          .map(([label, value]) => (
            <div key={label}>
              <dt className="font-semibold">{label}</dt>
              <dd className={caption}>{value}</dd>
            </div>
          ))}
      </dl>
      {method === "Hardware" && <KitList values={values.kits} />}
      <button className={primary} onClick={finish}>
        Complete {method.toLowerCase()} method
      </button>
    </section>
  );
}

const sampleCaptions =
  "data:text/vtt;charset=utf-8," +
  encodeURIComponent(
    "WEBVTT\n\n00:00:00.000 --> 00:00:04.000\nPreview caption track · sample text\n",
  );

export function EnrolledPreview({
  content,
  record,
  save,
}: {
  content: Content;
  record: LearningRecord;
  save: (record: LearningRecord) => void;
}) {
  const lessons = content.modules.flatMap((module) => module.lessons);
  const [selected, select] = useState(lessons[0]?.id ?? "");
  const active = lessons.find((item) => item.id === selected);
  const eligible = certificateEligible(content, record);
  const done = lessons.filter((item) => record.done.includes(item.id)).length;
  if (!lessons.length)
    return <Empty>Add a lesson to try the enrolled experience.</Empty>;
  return (
    <section
      aria-label="Enrolled experience preview"
      className="grid min-w-0 items-start gap-4 lg:grid-cols-[minmax(0,1fr)_17rem]"
    >
      <div className="min-w-0 space-y-3">
        <section className={panel + " space-y-3"}>
          <div>
            <p className={caption} role="status">
              {done} of {lessons.length} activities completed
              {content.certificate &&
                (eligible
                  ? " · Certificate requirements met"
                  : " · Certificate requirements pending")}
            </p>
            <h2 className={heading + " break-words"}>
              {active?.title || "Untitled lesson"}
            </h2>
          </div>
          {active && (
            <div key={active.id} className="space-y-3">
              {active.prerequisite &&
              !record.done.includes(active.prerequisite) ? (
                <p className={caption}>
                  Complete the prerequisite to unlock this lesson.
                </p>
              ) : (
                <>
                  {active.video && (
                    <video
                      controls
                      preload="none"
                      className="w-full rounded-xl bg-slate-950"
                      src={asset("videos", active.video + ".mp4")}
                      poster={
                        active.poster
                          ? asset("images", active.poster + "-v2.webp")
                          : undefined
                      }
                      onEnded={() => {
                        if (active.rule === "Watch to end")
                          save(completeLesson(record, active));
                      }}
                    >
                      {active.captions && (
                        <track
                          kind="captions"
                          srcLang="en"
                          label="English sample"
                          src={sampleCaptions}
                        />
                      )}
                    </video>
                  )}
                  {active.notes && (
                    <p className={caption + " whitespace-pre-wrap break-words"}>
                      {active.notes}
                    </p>
                  )}
                  {isPractical(active.kind) && (
                    <PracticalPreview
                      lesson={active}
                      finish={() => save(completeLesson(record, active))}
                    />
                  )}
                  {isAssessment(active.kind) && (
                    <AssessmentPreview
                      lesson={active}
                      record={record}
                      save={save}
                    />
                  )}
                  {active.rule === "Manual completion" && (
                    <button
                      className={primary}
                      disabled={record.done.includes(active.id)}
                      onClick={() => save(completeLesson(record, active))}
                    >
                      Mark lesson complete
                    </button>
                  )}
                </>
              )}
            </div>
          )}
        </section>
        {active &&
          (!active.prerequisite ||
            record.done.includes(active.prerequisite)) && (
            <Resources resources={active.resources} />
          )}
      </div>
      <aside className={panel + " space-y-3"}>
        <h3 className={heading}>Enrolled curriculum</h3>
        {content.modules.map((module) => (
          <section className="space-y-1" key={module.id}>
            <h4 className="break-words text-sm font-semibold">
              {module.title || "Untitled module"}
            </h4>
            {module.lessons.map((item) => (
              <button
                key={item.id}
                className={
                  secondary +
                  " w-full justify-between text-left aria-pressed:bg-brand-primary-light"
                }
                aria-pressed={selected === item.id}
                onClick={() => select(item.id)}
              >
                <span className="min-w-0 break-words">
                  {item.title || "Untitled lesson"}
                </span>
                {record.done.includes(item.id) && (
                  <span className="shrink-0 text-xs">Complete</span>
                )}
              </button>
            ))}
          </section>
        ))}
      </aside>
    </section>
  );
}
