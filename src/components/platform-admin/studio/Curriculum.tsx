import { useState } from "react";
import { ArrowDown, ArrowUp, GripVertical } from "lucide-react";
import {
  caption,
  Dialog,
  heading,
  panel,
  primary,
  secondary,
  Select,
} from "../ui";
import { Text } from "./Fields";
import LessonEditor from "./LessonEditor";
import {
  blankLesson,
  lessonKinds,
  moveItem,
  type Content,
  type CourseModule,
  type LessonKind,
} from "./model";

function OrderControls({
  label,
  index,
  count,
  move,
}: {
  label: string;
  index: number;
  count: number;
  move: (offset: number) => void;
}) {
  return (
    <div className="flex shrink-0 gap-1">
      <button
        className={secondary}
        type="button"
        disabled={!index}
        aria-label={"Move " + label + " up"}
        onClick={() => move(-1)}
      >
        <ArrowUp size={15} aria-hidden />
      </button>
      <button
        className={secondary}
        type="button"
        disabled={index + 1 >= count}
        aria-label={"Move " + label + " down"}
        onClick={() => move(1)}
      >
        <ArrowDown size={15} aria-hidden />
      </button>
    </div>
  );
}

export default function Curriculum({
  content,
  setContent,
}: {
  content: Content;
  setContent: (content: Content) => void;
}) {
  const [selected, select] = useState("");
  const [moveMessage, announce] = useState("");
  const [newKind, setKind] = useState<LessonKind>("Video lesson");
  const [deletion, deleteTarget] = useState<{
    label: string;
    remove: () => void;
  }>();
  const modules = content.modules;
  const save = (next: CourseModule[]) =>
    setContent({ ...content, modules: next });
  const edit = (next: CourseModule) =>
    save(modules.map((module) => (module.id === next.id ? next : module)));
  const removeModule = (id: string) => {
    if (
      modules
        .find((module) => module.id === id)
        ?.lessons.some((lesson) => lesson.id === selected)
    )
      select("");
    save(modules.filter((module) => module.id !== id));
  };
  const moveModule = (source: string, target: string) => {
    const next = moveItem(modules, source, target);
    if (next !== modules) {
      save(next);
      announce(
        "Module moved to position " +
          (next.findIndex((item) => item.id === source) + 1) +
          ".",
      );
    }
  };
  const moveLesson = (source: string, moduleId: string, target: string) => {
    const origin = modules.find((module) =>
      module.lessons.some((lesson) => lesson.id === source),
    );
    const destination = modules.find((module) => module.id === moduleId);
    const item = origin?.lessons.find((lesson) => lesson.id === source);
    if (!origin || !destination || !item || source === target) return;
    if (origin === destination) {
      const ordered = target
        ? moveItem(origin.lessons, source, target)
        : [...origin.lessons.filter((lesson) => lesson.id !== source), item];
      edit({ ...origin, lessons: ordered });
    } else {
      const next = [...destination.lessons];
      const index = next.findIndex((lesson) => lesson.id === target);
      next.splice(index < 0 ? next.length : index, 0, item);
      save(
        modules.map((module) =>
          module.id === origin.id
            ? {
                ...module,
                lessons: module.lessons.filter(
                  (lesson) => lesson.id !== source,
                ),
              }
            : module.id === destination.id
              ? { ...module, lessons: next }
              : module,
        ),
      );
    }
    announce((item.title || "Lesson") + " moved within the curriculum.");
  };
  const selectedModule = modules.find((module) =>
    module.lessons.some((item) => item.id === selected),
  );
  const lesson = selectedModule?.lessons.find((item) => item.id === selected);
  const ordered = modules.flatMap((module) => module.lessons);
  return (
    <section className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className={heading}>Curriculum editor</h2>
          <p className={caption}>
            Drag the handles or use the arrow buttons to reorder. Lesson
            references stay attached to their IDs.
          </p>
        </div>
        <button
          className={primary}
          onClick={() =>
            save([
              ...modules,
              { id: crypto.randomUUID(), title: "", lessons: [] },
            ])
          }
        >
          Add module
        </button>
      </div>
      <p role="status" className="sr-only">
        {moveMessage}
      </p>
      <div className="grid items-start gap-4 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]">
        <ol className="space-y-3">
          {modules.map((module, index) => (
            <li
              key={module.id}
              className={panel + " space-y-3"}
              onDragOver={(event) => {
                if (
                  event.dataTransfer.types.some(
                    (type) =>
                      type === "application/x-sb-module" ||
                      type === "application/x-sb-lesson",
                  )
                )
                  event.preventDefault();
              }}
              onDrop={(event) => {
                event.preventDefault();
                const id = event.dataTransfer.getData(
                  "application/x-sb-module",
                );
                const source = event.dataTransfer.getData(
                  "application/x-sb-lesson",
                );
                if (id) moveModule(id, module.id);
                else if (source) moveLesson(source, module.id, "");
              }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="flex items-center gap-2 text-sm font-bold">
                  <span
                    draggable
                    className="cursor-grab rounded bg-brand-primary-light p-2"
                    title="Drag module"
                    data-testid={"module-handle-" + index}
                    onDragStart={(event) =>
                      event.dataTransfer.setData(
                        "application/x-sb-module",
                        module.id,
                      )
                    }
                  >
                    <GripVertical size={16} aria-hidden />
                  </span>
                  Module {index + 1}
                </h3>
                <OrderControls
                  label={"module " + (index + 1)}
                  index={index}
                  count={modules.length}
                  move={(offset) =>
                    moveModule(module.id, modules[index + offset].id)
                  }
                />
              </div>
              <Text
                label={"Module " + (index + 1) + " title"}
                value={module.title}
                change={(title) => edit({ ...module, title })}
                max={120}
              />
              <ol className="space-y-2">
                {module.lessons.map((item, lessonIndex) => (
                  <li
                    key={item.id}
                    className="flex flex-wrap items-center gap-2 rounded-xl border border-brand-primary/15 p-2 has-[[aria-pressed=true]]:bg-brand-primary-light/55"
                    onDragOver={(event) => {
                      if (
                        event.dataTransfer.types.includes(
                          "application/x-sb-lesson",
                        )
                      )
                        event.preventDefault();
                    }}
                    onDrop={(event) => {
                      const id = event.dataTransfer.getData(
                        "application/x-sb-lesson",
                      );
                      if (id) {
                        event.preventDefault();
                        event.stopPropagation();
                        moveLesson(id, module.id, item.id);
                      }
                    }}
                  >
                    <span
                      draggable
                      className="cursor-grab rounded bg-brand-primary-light p-2"
                      title="Drag lesson"
                      data-testid={"lesson-handle-" + index + "-" + lessonIndex}
                      onDragStart={(event) =>
                        event.dataTransfer.setData(
                          "application/x-sb-lesson",
                          item.id,
                        )
                      }
                    >
                      <GripVertical size={16} aria-hidden />
                    </span>
                    <button
                      className="min-h-10 min-w-0 flex-1 break-words px-1 text-left text-sm font-semibold hover:underline"
                      aria-pressed={selected === item.id}
                      onClick={() => select(item.id)}
                    >
                      {item.title || "Untitled lesson"}
                      <span className="block text-xs font-normal">
                        {item.kind} · {item.required ? "Required" : "Optional"}
                      </span>
                    </button>
                    <OrderControls
                      label={item.title || "lesson " + (lessonIndex + 1)}
                      index={lessonIndex}
                      count={module.lessons.length}
                      move={(offset) =>
                        moveLesson(
                          item.id,
                          module.id,
                          module.lessons[lessonIndex + offset].id,
                        )
                      }
                    />
                  </li>
                ))}
              </ol>
              <div className="grid items-end gap-2 sm:grid-cols-[minmax(0,1fr)_auto]">
                <Select
                  label={"New lesson type in module " + (index + 1)}
                  value={newKind}
                  options={lessonKinds}
                  onChange={(kind) => setKind(kind as LessonKind)}
                />
                <button
                  className={secondary}
                  onClick={() => {
                    const item = blankLesson(newKind);
                    edit({ ...module, lessons: [...module.lessons, item] });
                    select(item.id);
                  }}
                >
                  Add lesson
                </button>
              </div>
              <button
                className={secondary}
                onClick={() =>
                  deleteTarget({
                    label: module.title || "Module " + (index + 1),
                    remove: () => removeModule(module.id),
                  })
                }
              >
                Delete module {index + 1}
              </button>
            </li>
          ))}
        </ol>
        {selectedModule && lesson ? (
          <div className="min-w-0 space-y-2">
            <LessonEditor
              key={lesson.id}
              lesson={lesson}
              earlier={ordered.slice(
                0,
                ordered.findIndex((item) => item.id === lesson.id),
              )}
              edit={(next) =>
                edit({
                  ...selectedModule,
                  lessons: selectedModule.lessons.map((item) =>
                    item.id === next.id ? next : item,
                  ),
                })
              }
            />
            <div
              className={
                panel + " grid gap-2 sm:grid-cols-[minmax(0,1fr)_auto]"
              }
            >
              <Select
                label="Move lesson to module"
                value={selectedModule.id}
                options={modules.map((module, index) => [
                  module.id,
                  module.title || "Module " + (index + 1),
                ])}
                onChange={(id) => moveLesson(lesson.id, id, "")}
              />
              <button
                className={secondary + " self-end"}
                onClick={() =>
                  deleteTarget({
                    label: lesson.title || "Untitled lesson",
                    remove: () => {
                      edit({
                        ...selectedModule,
                        lessons: selectedModule.lessons.filter(
                          (item) => item.id !== lesson.id,
                        ),
                      });
                      select("");
                    },
                  })
                }
              >
                Delete selected lesson
              </button>
            </div>
          </div>
        ) : (
          <div className={panel + " text-sm text-slate-600"}>
            Select a lesson to edit its content, resources and completion rules.
          </div>
        )}
      </div>
      {deletion && (
        <Dialog
          title="Confirm curriculum deletion"
          close={() => deleteTarget(undefined)}
        >
          <p className={caption}>
            Remove {deletion.label} from this draft? Existing versions retain
            their content.
          </p>
          <button
            className={primary + " mt-3"}
            onClick={() => {
              deletion.remove();
              deleteTarget(undefined);
            }}
          >
            Delete from draft
          </button>
        </Dialog>
      )}
    </section>
  );
}
