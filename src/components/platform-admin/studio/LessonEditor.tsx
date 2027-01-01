import { useState } from "react";
import { caption, control, heading, panel, secondary, Select } from "../ui";
import { Checks, Text, Toggle } from "./Fields";
import { asset, kitOptions, mediaOptions } from "./fixtures";
import {
  allowedMethods,
  blankQuestion,
  isAssessment,
  isPractical,
  lessonKinds,
  platforms,
  questionTypes,
  resourceKinds,
  type Lesson,
  type Question,
  type Rule,
} from "./model";

function NumberField({
  label,
  value,
  change,
  max = 100,
}: {
  label: string;
  value: number;
  change: (value: number) => void;
  max?: number;
}) {
  return (
    <label className="grid gap-1 text-sm font-medium">
      {label}
      <input
        type="number"
        min="1"
        max={max}
        className={control}
        value={value || ""}
        onChange={(event) => change(Number(event.target.value))}
      />
    </label>
  );
}

function Questions({
  lesson,
  edit,
}: {
  lesson: Lesson;
  edit: (lesson: Lesson) => void;
}) {
  const config = lesson.assessment;
  const change = (next: Partial<typeof config>) =>
    edit({ ...lesson, assessment: { ...config, ...next } });
  const update = (next: Question) =>
    change({
      questions: config.questions.map((question) =>
        question.id === next.id ? next : question,
      ),
    });
  return (
    <section className="space-y-3">
      <h3 className={heading}>Assessment configuration</h3>
      <div className="grid gap-3 sm:grid-cols-2">
        <NumberField
          label="Passing score (%)"
          value={config.passing}
          change={(passing) => change({ passing })}
        />
        {config.retakes && (
          <NumberField
            label="Maximum attempts"
            value={config.attempts}
            change={(attempts) => change({ attempts })}
          />
        )}
      </div>
      <Toggle
        checked={config.retakes}
        change={(retakes) => change({ retakes })}
      >
        Allow retakes and retain the best result
      </Toggle>
      {config.questions.map((question, index) => (
        <fieldset
          key={question.id}
          className="space-y-3 rounded-xl border border-brand-primary/15 p-3"
        >
          <legend className="px-1 text-sm font-semibold">
            Question {index + 1}
          </legend>
          <Select
            label="Question type"
            value={question.type}
            options={questionTypes}
            onChange={(value) => {
              const type = value as Question["type"];
              update({
                ...question,
                type,
                answers: [],
                options:
                  type === "True / false"
                    ? ["True", "False"]
                    : question.type === "True / false"
                      ? ["", ""]
                      : question.options,
              });
            }}
          />
          <Text
            label="Question prompt"
            value={question.prompt}
            change={(prompt) => update({ ...question, prompt })}
          />
          <div className="space-y-2">
            {question.options.map((option, choice) => (
              <div
                key={choice}
                className="grid gap-1 rounded-lg bg-brand-primary-light/55 p-2 sm:grid-cols-[minmax(0,1fr)_auto]"
              >
                {question.type === "True / false" ? (
                  <p className="p-2 text-sm">{option}</p>
                ) : (
                  <Text
                    label={"Option " + (choice + 1)}
                    value={option}
                    change={(value) =>
                      update({
                        ...question,
                        options: question.options.map((item, i) =>
                          i === choice ? value : item,
                        ),
                      })
                    }
                  />
                )}
                <div className="flex flex-wrap items-end gap-2">
                  <label className="flex min-h-10 items-center gap-2 text-sm">
                    <input
                      type={
                        question.type === "Multiple select"
                          ? "checkbox"
                          : "radio"
                      }
                      name={question.id}
                      checked={question.answers.includes(choice)}
                      className="accent-[#17463a]"
                      onChange={(event) =>
                        update({
                          ...question,
                          answers:
                            question.type !== "Multiple select"
                              ? [choice]
                              : event.target.checked
                                ? [...question.answers, choice]
                                : question.answers.filter(
                                    (item) => item !== choice,
                                  ),
                        })
                      }
                    />
                    Correct <span className="sr-only">option {choice + 1}</span>
                  </label>
                  {question.type !== "True / false" &&
                    question.options.length > 2 && (
                      <button
                        className={secondary}
                        onClick={() =>
                          update({
                            ...question,
                            options: question.options.filter(
                              (_, i) => i !== choice,
                            ),
                            answers: question.answers
                              .filter((item) => item !== choice)
                              .map((item) => (item > choice ? item - 1 : item)),
                          })
                        }
                      >
                        Remove option {choice + 1}
                      </button>
                    )}
                </div>
              </div>
            ))}
          </div>
          {question.type !== "True / false" && question.options.length < 8 && (
            <button
              className={secondary}
              onClick={() =>
                update({ ...question, options: [...question.options, ""] })
              }
            >
              Add option
            </button>
          )}
          <NumberField
            label="Points"
            value={question.marks}
            change={(marks) => update({ ...question, marks })}
            max={1000}
          />
          <Text
            label="Answer explanation"
            lines={2}
            value={question.explanation}
            change={(explanation) => update({ ...question, explanation })}
          />
          <button
            className={secondary}
            onClick={() =>
              change({
                questions: config.questions.filter(
                  (item) => item.id !== question.id,
                ),
              })
            }
          >
            Remove question {index + 1}
          </button>
        </fieldset>
      ))}
      <button
        className={secondary}
        onClick={() =>
          change({ questions: [...config.questions, blankQuestion()] })
        }
      >
        Add question
      </button>
    </section>
  );
}

export default function LessonEditor({
  lesson,
  edit,
  earlier,
}: {
  lesson: Lesson;
  edit: (lesson: Lesson) => void;
  earlier: Lesson[];
}) {
  const [panelName, setPanel] = useState("Content");
  const choices = [
    "Manual completion",
    ...(lesson.kind === "Video lesson" ? ["Watch to end"] : []),
  ];
  const mode = lesson.practical;
  const practicalChange = (values: Partial<typeof mode>) =>
    edit({ ...lesson, practical: { ...mode, ...values } });
  return (
    <section className={panel + " min-w-0 space-y-4"}>
      <header>
        <p className={caption}>{lesson.kind}</p>
        <h3 className={heading}>Edit lesson</h3>
      </header>
      <div className="grid gap-3 sm:grid-cols-2">
        <Select
          label="Lesson type"
          value={lesson.kind}
          options={lessonKinds}
          onChange={(value) => {
            const kind = value as Lesson["kind"];
            const rule = isAssessment(kind)
              ? "Pass assessment"
              : isPractical(kind)
                ? "Complete practical method"
                : "Manual completion";
            const practical =
              isPractical(kind) && !isPractical(lesson.kind)
                ? {
                    ...lesson.practical,
                    mode: (kind === "Hardware practical"
                      ? "Hardware required"
                      : "Digital only") as typeof lesson.practical.mode,
                  }
                : lesson.practical;
            edit({ ...lesson, kind, rule, practical });
            setPanel("Content");
          }}
        />
        <Text
          label="Lesson title"
          value={lesson.title}
          change={(title) => edit({ ...lesson, title })}
        />
        <Select
          label="Prerequisite lesson"
          value={lesson.prerequisite}
          all="No prerequisite"
          options={[
            ...earlier.map(
              (item) => [item.id, item.title || "Untitled lesson"] as const,
            ),
            ...(!lesson.prerequisite ||
            earlier.some((item) => item.id === lesson.prerequisite)
              ? []
              : [[lesson.prerequisite, "Unavailable prerequisite"] as const]),
          ]}
          onChange={(prerequisite) => edit({ ...lesson, prerequisite })}
        />
        <Toggle
          checked={lesson.required}
          change={(required) => edit({ ...lesson, required })}
        >
          Required activity
        </Toggle>
        {isAssessment(lesson.kind) || isPractical(lesson.kind) ? (
          <p className={caption}>Completion rule · {lesson.rule}</p>
        ) : (
          <Select
            label="Completion rule"
            value={lesson.rule}
            options={choices}
            onChange={(rule) => edit({ ...lesson, rule: rule as Rule })}
          />
        )}
      </div>
      <div
        className="flex flex-wrap gap-2 border-b border-brand-primary/10 pb-2"
        aria-label="Lesson editor sections"
      >
        {[
          "Content",
          "Resources",
          ...(isAssessment(lesson.kind) ? ["Assessment"] : []),
          ...(isPractical(lesson.kind) ? ["Practical"] : []),
        ].map((name) => (
          <button
            key={name}
            className={secondary + " aria-pressed:bg-brand-primary-light"}
            aria-pressed={panelName === name}
            onClick={() => setPanel(name)}
          >
            {name}
          </button>
        ))}
      </div>
      {panelName === "Content" && (
        <div className="space-y-3">
          <Text
            label="Lesson content and instructions"
            value={lesson.notes}
            lines={4}
            change={(notes) => edit({ ...lesson, notes })}
          />
          {lesson.kind === "Video lesson" && (
            <>
              <div className="grid gap-3 sm:grid-cols-2">
                <Select
                  label="Public sample video"
                  value={lesson.video}
                  options={mediaOptions}
                  all="Choose a public sample"
                  onChange={(video) =>
                    edit({
                      ...lesson,
                      video,
                      media: video ? "Sample ready" : "Awaiting upload",
                    })
                  }
                />
                <Select
                  label="Lesson thumbnail"
                  value={lesson.poster}
                  options={mediaOptions}
                  all="Use video frame"
                  onChange={(poster) => edit({ ...lesson, poster })}
                />
              </div>
              <Toggle
                checked={lesson.captions}
                change={(captions) => edit({ ...lesson, captions })}
              >
                Display the preview caption track
              </Toggle>
              <p role="status" className={caption}>
                {lesson.media} · Future uploads will require protected media
                storage.
              </p>
              <button
                className={secondary}
                onClick={() => edit({ ...lesson, media: "Processing preview" })}
              >
                Simulate upload and processing
              </button>
              {lesson.media === "Processing preview" && (
                <button
                  className={secondary + " ml-2"}
                  onClick={() =>
                    edit({
                      ...lesson,
                      media: lesson.video ? "Sample ready" : "Awaiting upload",
                    })
                  }
                >
                  Finish processing preview
                </button>
              )}
              {lesson.video && (
                <video
                  className="w-full max-w-md rounded-xl bg-slate-950"
                  key={lesson.video}
                  controls
                  preload="none"
                  poster={
                    lesson.poster
                      ? asset("images", lesson.poster + "-v2.webp")
                      : undefined
                  }
                  src={asset("videos", lesson.video + ".mp4")}
                />
              )}
            </>
          )}
        </div>
      )}
      {panelName === "Resources" && (
        <section className="space-y-3">
          <h3 className={heading}>Lesson resources</h3>
          <p className={caption}>
            Add fictional text, inline code or a link from the approved learning
            platforms.
          </p>
          {lesson.resources.map((resource, index) => {
            const update = (values: Partial<typeof resource>) =>
              edit({
                ...lesson,
                resources: lesson.resources.map((item) =>
                  item.id === resource.id ? { ...item, ...values } : item,
                ),
              });
            return (
              <fieldset
                key={resource.id}
                className="space-y-3 rounded-xl border border-brand-primary/15 p-3"
              >
                <legend className="px-1 text-sm font-semibold">
                  Resource {index + 1}
                </legend>
                <Text
                  label="Resource title"
                  value={resource.title}
                  change={(title) => update({ title })}
                />
                <Select
                  label="Resource type"
                  value={resource.kind}
                  options={resourceKinds}
                  onChange={(kind) => update({ kind })}
                />
                <Text
                  label={
                    resource.kind === "Code"
                      ? "Inline code"
                      : "Fictional document content"
                  }
                  value={resource.content}
                  lines={3}
                  change={(content) => update({ content })}
                />
                <Select
                  label="Approved platform link"
                  value={resource.link}
                  all="No external link"
                  options={platforms.map(([id, label]) => [id, label])}
                  onChange={(link) => update({ link })}
                />
                <button
                  className={secondary}
                  onClick={() =>
                    edit({
                      ...lesson,
                      resources: lesson.resources.filter(
                        (item) => item.id !== resource.id,
                      ),
                    })
                  }
                >
                  Remove resource {index + 1}
                </button>
              </fieldset>
            );
          })}
          <button
            className={secondary}
            onClick={() =>
              edit({
                ...lesson,
                resources: [
                  ...lesson.resources,
                  {
                    id: crypto.randomUUID(),
                    kind: "Worksheet",
                    title: "",
                    content: "",
                    link: "",
                  },
                ],
              })
            }
          >
            Add resource
          </button>
        </section>
      )}
      {panelName === "Assessment" && <Questions lesson={lesson} edit={edit} />}
      {panelName === "Practical" && (
        <section className="space-y-3">
          <h3 className={heading}>Practical methods</h3>
          <Select
            label="Hardware model"
            value={mode.mode}
            options={["Digital only", "Hardware optional", "Hardware required"]}
            onChange={(value) =>
              practicalChange({ mode: value as typeof mode.mode })
            }
          />
          {mode.mode === "Hardware optional" && (
            <p className={caption}>
              Virtual and hardware tutorials satisfy the same outcome once.
            </p>
          )}
          {allowedMethods(mode).includes("Virtual") && (
            <>
              <Text
                label="Required software"
                value={mode.software}
                change={(software) => practicalChange({ software })}
              />
              <Text
                label="Virtual tutorial"
                value={mode.virtual}
                lines={3}
                change={(virtual) => practicalChange({ virtual })}
              />
            </>
          )}
          {allowedMethods(mode).includes("Hardware") && (
            <>
              <Text
                label="Required components"
                value={mode.components}
                change={(components) => practicalChange({ components })}
              />
              <Text
                label="Hardware tutorial"
                value={mode.hardware}
                lines={3}
                change={(hardware) => practicalChange({ hardware })}
              />
              <Text
                label="Safety guidance"
                value={mode.safety}
                change={(safety) => practicalChange({ safety })}
              />
              <Checks
                legend="Compatible kits"
                options={kitOptions}
                values={mode.kits}
                change={(kits) => practicalChange({ kits })}
              />
            </>
          )}
          <Text
            label="Testing"
            value={mode.testing}
            change={(testing) => practicalChange({ testing })}
          />
          <Text
            label="Troubleshooting"
            value={mode.troubleshooting}
            change={(troubleshooting) => practicalChange({ troubleshooting })}
          />
        </section>
      )}
    </section>
  );
}
