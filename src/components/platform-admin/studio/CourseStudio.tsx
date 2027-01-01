import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, BookOpen, FilePlus2, History } from "lucide-react";
import type { AdminRole } from "../model";
import type { Destination } from "../Directories";
import {
  caption,
  control,
  Empty,
  heading,
  panel,
  primary,
  secondary,
  Select,
} from "../ui";
import Curriculum from "./Curriculum";
import { Checks, Text, Toggle } from "./Fields";
import { kitOptions, mediaOptions } from "./fixtures";
import {
  blankCourse,
  duplicateCourse,
  emptyRecord,
  stages,
  transition,
  validateCourse,
  type Content,
  type CourseDraft,
  type LearningRecord,
  type Stage,
} from "./model";
import { EnrolledPreview, PublicPreview } from "./Previews";

export default function CourseStudio({
  data,
  recordId,
  role,
  publishing,
  href,
  update,
  learning,
  saveLearning,
}: {
  data: CourseDraft[];
  recordId: string;
  role: AdminRole;
  publishing: boolean;
  href: Destination;
  update: (course: CourseDraft) => void;
  learning: Record<string, LearningRecord>;
  saveLearning: (key: string, result: LearningRecord) => void;
}) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("");
  const [tab, setTab] = useState("Course details");
  const [versionChoice, setVersion] = useState("working");
  const [message, setMessage] = useState("");
  const [issues, setIssues] = useState<string[]>([]);
  const course = data.find((item) => item.id === recordId);
  const found = data.filter(
    (item) =>
      (!filter || item.stage === filter) &&
      [
        item.working.content.title,
        item.working.content.category,
        item.id,
        item.publicSlug,
      ].some((value) =>
        value?.toLowerCase().includes(search.trim().toLowerCase()),
      ),
  );
  if (!recordId)
    return (
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className={caption}>
            Prepare and review course versions using fictional curriculum and
            existing public media.
          </p>
          <button className={primary} onClick={() => update(blankCourse())}>
            <FilePlus2 size={16} aria-hidden /> Create course
          </button>
        </div>
        <section
          className={panel + " grid gap-3 sm:grid-cols-2"}
          aria-label="Course filters"
        >
          <label className="grid gap-1 text-sm font-medium">
            Search courses
            <input
              type="search"
              className={control}
              value={search}
              placeholder="Title, category or course ID"
              onChange={(event) => setSearch(event.target.value)}
            />
          </label>
          <Select
            label="Publication status"
            value={filter}
            options={stages}
            all="All states"
            onChange={setFilter}
          />
        </section>
        <p className={caption} role="status">
          {found.length} {found.length === 1 ? "course" : "courses"}
        </p>
        {found.length ? (
          <ul className="grid gap-3 lg:grid-cols-2">
            {found.map((item) => (
              <li key={item.id}>
                <Link
                  href={href("courses", { course: item.id })}
                  className={
                    panel +
                    " flex h-full items-start gap-3 hover:border-brand-primary/40"
                  }
                >
                  <span className="rounded-xl bg-brand-primary-light p-2">
                    <BookOpen size={19} aria-hidden />
                  </span>
                  <div className="min-w-0">
                    <p className={caption}>
                      {item.stage} · Version {item.working.number}
                    </p>
                    <h2 className={heading + " break-words"}>
                      {item.working.content.title || "Untitled course"}
                    </h2>
                    <p className={caption}>
                      {[
                        item.working.content.category,
                        item.working.content.difficulty,
                      ]
                        .filter(Boolean)
                        .join(" · ")}
                    </p>
                    {item.stage !== "Published" && item.releases.length > 0 && (
                      <p className={caption}>
                        Published snapshot v{item.releases.at(-1)?.number}{" "}
                        retained
                      </p>
                    )}
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <Empty>No courses match these filters.</Empty>
        )}
      </div>
    );
  if (!course)
    return (
      <>
        <Link className={secondary} href={href("courses")}>
          Back to courses
        </Link>
        <Empty>This course is unavailable in the preview.</Empty>
      </>
    );
  const content = course.working.content;
  const editable = course.stage === "Draft";
  const superAdmin = role === "super-admin";
  const selected = course.releases.find(
    (item) => String(item.number) === versionChoice,
  );
  const preview = selected ?? course.working;
  const learningKey =
    course.id + "/" + (selected ? "release-" : "draft-") + preview.number;
  const setContent = (next: Content) => {
    if (!editable) return;
    update({ ...course, working: { ...course.working, content: next } });
    setIssues([]);
  };
  function publish(destination: Stage) {
    if (!course || !publishing) return;
    const next = transition(course, destination, role);
    if (!next) {
      setIssues(validateCourse(course.working.content));
      setMessage(
        "The status could not be changed. Review the requirements below.",
      );
      return;
    }
    update(next);
    setIssues([]);
    setMessage("Preview course status updated to " + destination + ".");
    if (destination === "Draft") {
      setVersion("working");
      setTab("Course details");
    }
    if (destination !== "Draft" && tab === "Curriculum editor")
      setTab("Course details");
  }
  const button = (state: Stage, label: string) => (
    <button
      className={secondary}
      disabled={!publishing}
      onClick={() => publish(state)}
    >
      {label}
    </button>
  );
  return (
    <div className="space-y-4">
      <Link className={secondary} href={href("courses")}>
        <ArrowLeft size={16} aria-hidden /> Courses
      </Link>
      <section className={panel + " space-y-3"}>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className={caption}>
              {course.stage} · Working version {course.working.number}
            </p>
            <h2 className="break-words text-xl font-bold">
              {content.title || "Untitled course"}
            </h2>
            {course.publicSlug && (
              <p className={caption + " break-all"}>
                Catalogue reference · {course.id} · {course.publicSlug}
              </p>
            )}
          </div>
          <button
            className={secondary}
            onClick={() => update(duplicateCourse(course))}
          >
            Duplicate course
          </button>
        </div>
        <div className="flex flex-wrap gap-2">
          {editable && (
            <>
              <button
                className={secondary}
                onClick={() => {
                  const next = validateCourse(content);
                  setIssues(next);
                  setMessage(
                    next.length
                      ? "Check these requirements before submitting."
                      : "Course validation passed.",
                  );
                }}
              >
                Validate course
              </button>
              {button("Under Review", "Submit for review")}
            </>
          )}
          {(course.stage === "Under Review" ||
            (course.stage === "Ready to Publish" && superAdmin)) &&
            button("Draft", "Return to draft")}
          {course.stage === "Under Review" &&
            superAdmin &&
            button("Ready to Publish", "Mark ready to publish")}
          {course.stage === "Ready to Publish" &&
            superAdmin &&
            button("Published", "Publish sample version")}
          {course.stage === "Published" &&
            button("Draft", "Create draft revision")}
          {course.stage === "Archived" &&
            superAdmin &&
            button("Draft", "Restore as draft")}
          {course.stage !== "Archived" &&
            superAdmin &&
            button("Archived", "Archive course")}
        </div>
        {message && (
          <p role="status" className={caption}>
            {message}
          </p>
        )}
        {!!issues.length && (
          <ul
            className="list-disc space-y-1 pl-5 text-sm text-red-800"
            aria-label="Course validation issues"
          >
            {issues.map((issue, i) => (
              <li key={i}>{issue}</li>
            ))}
          </ul>
        )}
        {!publishing && (
          <p className={caption}>
            Publishing permission is required to change course status.
          </p>
        )}
        {course.stage === "Ready to Publish" && !superAdmin && (
          <p className={caption}>
            Super Admin approval is required to publish.
          </p>
        )}
      </section>
      <nav className="flex flex-wrap gap-2" aria-label="Course editor views">
        {[
          "Course details",
          ...(editable ? ["Curriculum editor"] : []),
          "Public page preview",
          "Enrolled experience",
          "Version history",
        ].map((label) => (
          <button
            key={label}
            className={secondary + " aria-pressed:bg-brand-primary-light"}
            aria-pressed={tab === label}
            onClick={() => setTab(label)}
          >
            {label}
          </button>
        ))}
      </nav>
      {tab === "Course details" &&
        (editable ? (
          <section className={panel + " space-y-4"}>
            <div className="grid gap-3 md:grid-cols-2">
              <Text
                label="Course title"
                value={content.title}
                max={150}
                change={(title) => setContent({ ...content, title })}
              />
              <Text
                label="Duration"
                value={content.duration}
                max={100}
                change={(duration) => setContent({ ...content, duration })}
              />
              <Select
                label="Category"
                value={content.category}
                all="Choose category"
                options={[
                  "Robotics",
                  "IoT",
                  "Arduino",
                  "Coding",
                  "AI",
                  "STEM Basics",
                ]}
                onChange={(category) => setContent({ ...content, category })}
              />
              <Select
                label="Difficulty"
                value={content.difficulty}
                all="Choose difficulty"
                options={["Beginner", "Intermediate", "Advanced"]}
                onChange={(difficulty) =>
                  setContent({ ...content, difficulty })
                }
              />
              <Select
                label="Thumbnail"
                value={content.thumbnail}
                all="Choose public artwork"
                options={mediaOptions}
                onChange={(thumbnail) => setContent({ ...content, thumbnail })}
              />
              <Select
                label="Overview video"
                value={content.overview}
                all="Choose public sample"
                options={mediaOptions}
                onChange={(overview) => setContent({ ...content, overview })}
              />
            </div>
            <Text
              label="Course description (English)"
              value={content.description}
              lines={3}
              change={(description) => setContent({ ...content, description })}
            />
            <Text
              label="Prerequisites"
              value={content.prerequisites}
              lines={2}
              change={(prerequisites) =>
                setContent({ ...content, prerequisites })
              }
            />
            <Text
              label="Learning outcomes"
              value={content.outcomes}
              lines={3}
              change={(outcomes) => setContent({ ...content, outcomes })}
            />
            <Checks
              legend="Compatible kits"
              values={content.kits}
              options={kitOptions}
              change={(kits) => setContent({ ...content, kits })}
            />
            <fieldset>
              <legend className="text-sm font-semibold">
                Certificate eligibility
              </legend>
              <Toggle
                checked={content.certificate}
                change={(certificate) =>
                  setContent({ ...content, certificate })
                }
              >
                Offer a certificate after completing required activities
              </Toggle>
              {content.certificate && (
                <Toggle
                  checked={content.requireFinal}
                  change={(requireFinal) =>
                    setContent({ ...content, requireFinal })
                  }
                >
                  Require passing final assessments even when optional for
                  course progress
                </Toggle>
              )}
            </fieldset>
          </section>
        ) : (
          <section className={panel + " space-y-2"}>
            <h3 className={heading}>Course details</h3>
            <p className={caption}>
              {content.category} · {content.difficulty} · {content.duration}
            </p>
            <p className={caption + " break-words"}>{content.description}</p>
            <p className={caption}>
              Use a draft to change curriculum and publication details.
            </p>
          </section>
        ))}
      {tab === "Curriculum editor" && editable && (
        <Curriculum content={content} setContent={setContent} />
      )}
      {(tab === "Public page preview" || tab === "Enrolled experience") && (
        <>
          <Select
            label="Preview version"
            value={versionChoice}
            options={[
              ["working", "Working version " + course.working.number],
              ...course.releases.map(
                (release) =>
                  [
                    String(release.number),
                    "Published version " + release.number,
                  ] as const,
              ),
            ]}
            onChange={setVersion}
          />
          {tab === "Public page preview" ? (
            <PublicPreview content={preview.content} />
          ) : (
            <EnrolledPreview
              key={learningKey}
              content={preview.content}
              record={learning[learningKey] ?? emptyRecord}
              save={(record) => saveLearning(learningKey, record)}
            />
          )}
        </>
      )}
      {tab === "Version history" && (
        <section className={panel + " space-y-3"}>
          <h3 className={heading + " flex items-center gap-2"}>
            <History size={18} aria-hidden /> Published snapshots
          </h3>
          <p className={caption}>
            Each published version keeps its own curriculum and preview
            progress. Certificate administration continues to use the original
            enrolment records.
          </p>
          {course.releases.length ? (
            <ul className="space-y-2">
              {course.releases.map((release) => (
                <li
                  key={release.number}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-brand-primary/15 p-2 text-sm"
                >
                  <span>
                    Version {release.number} · {release.content.title}
                  </span>
                  <button
                    className={secondary}
                    onClick={() => {
                      setVersion(String(release.number));
                      setTab("Enrolled experience");
                    }}
                  >
                    Open version {release.number}
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <p className={caption}>No published versions yet.</p>
          )}
        </section>
      )}
    </div>
  );
}
