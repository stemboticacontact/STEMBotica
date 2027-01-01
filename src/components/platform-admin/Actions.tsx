import { useState, type FormEvent } from "react";
import { renewalExpiry } from "../student/renewal";
import { courses } from "./fixtures";
import {
  assignmentProblem,
  canManageRestricted,
  studentExists,
  type AdminRole,
  type Assignment,
  type Records,
  type School,
  type Status,
  type Student,
} from "./model";
import {
  caption,
  control,
  CourseChecks,
  Dialog,
  Field,
  prettyDate,
  primary,
  Select,
} from "./ui";

export type Action =
  | { kind: "student"; student?: Student; schoolId?: string }
  | { kind: "school"; school?: School }
  | { kind: "school-admin"; school: School }
  | { kind: "status"; student: Student; status: Status }
  | { kind: "reset"; student: Student }
  | { kind: "assign"; student?: Student; school?: School }
  | { kind: "renew"; row: Assignment };

const token = (form: FormData, key: string) =>
  String(form.get(key) ?? "").trim();

export default function Actions({
  action,
  role,
  records,
  today,
  close,
  saveStudent,
  saveSchool,
  assign,
  renew,
  notify,
}: {
  action: Action;
  role: AdminRole;
  records: Records;
  today: string;
  close: () => void;
  saveStudent: (student: Student) => void;
  saveSchool: (school: School) => void;
  assign: (students: Student[], courseIds: string[]) => void;
  renew: (row: Assignment) => void;
  notify: (message: string) => void;
}) {
  const [error, setError] = useState("");
  const [type, setType] = useState(
    action.kind === "student" && (action.student?.schoolId || action.schoolId)
      ? "School"
      : "Personal",
  );
  const [schoolId, setSchool] = useState(
    action.kind === "student"
      ? (action.student?.schoolId ?? action.schoolId ?? "")
      : "",
  );
  const [ids, setIds] = useState<string[]>(
    action.kind === "assign" && action.student ? [action.student.id] : [],
  );
  const [courseIds, setCourses] = useState<string[]>([]);
  const [review, setReview] = useState(false);
  const restricted = canManageRestricted(role);
  const activeSchool = (id: string) =>
    !id ||
    records.schools.some(
      (school) => school.id === id && school.status === "Active",
    );
  const eligible = records.students.filter(
    (student) =>
      student.status === "Active" &&
      activeSchool(student.schoolId) &&
      (action.kind !== "assign" ||
        !action.school ||
        student.schoolId === action.school.id),
  );
  const targets = eligible.filter((student) => ids.includes(student.id));
  const conflicts = targets.flatMap((student) =>
    courseIds.flatMap((courseId) => {
      const problem = assignmentProblem(
        records.assignments,
        student,
        courseId,
        today,
      );
      return problem
        ? [
            student.name +
              " · " +
              courses.find((course) => course.id === courseId)?.title +
              " · " +
              problem,
          ]
        : [];
    }),
  );
  const unavailable =
    ((action.kind === "school" && !action.school) ||
      action.kind === "school-admin" ||
      (action.kind === "status" && action.status === "Archived")) &&
    !restricted;
  if (unavailable)
    return (
      <Dialog title="Super Admin permission required" close={close}>
        <p className={caption}>
          This operation requires a Super Admin preview.
        </p>
      </Dialog>
    );

  if (action.kind === "assign")
    return (
      <Dialog title="Assign courses" close={close}>
        <div className="space-y-4">
          {!action.student && (
            <fieldset className="space-y-1">
              <legend className="mb-1 font-semibold">Students</legend>
              {eligible.length === 0 && (
                <p className={caption}>
                  There are no active students available for assignment.
                </p>
              )}
              <div className="grid gap-1 sm:grid-cols-2">
                {eligible.map((student) => (
                  <label
                    key={student.id}
                    className="flex min-h-10 items-start gap-2 rounded-lg bg-brand-primary-light/55 px-2 py-2 text-sm"
                  >
                    <input
                      className="mt-1 accent-[#17463a]"
                      type="checkbox"
                      checked={ids.includes(student.id)}
                      onChange={(event) => {
                        setIds(
                          event.target.checked
                            ? [...ids, student.id]
                            : ids.filter((id) => id !== student.id),
                        );
                        setReview(false);
                      }}
                    />
                    <span>
                      {student.name} ·{" "}
                      {student.schoolId
                        ? student.schoolId.toUpperCase()
                        : "Personal"}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
          )}
          {action.student && <p className={caption}>{action.student.name}</p>}
          <CourseChecks
            values={courseIds}
            change={(values) => {
              setCourses(values);
              setReview(false);
            }}
          />
          {!!conflicts.length && (
            <ul role="alert" className="list-disc pl-5 text-sm text-red-800">
              {conflicts.map((message) => (
                <li key={message}>{message}</li>
              ))}
            </ul>
          )}
          {review && (
            <p role="status" className={caption}>
              {courseIds.length} courses for {targets.length} students · Access
              through {prettyDate(renewalExpiry(today, today))}
            </p>
          )}
          <button
            type="button"
            className={primary}
            disabled={
              !targets.length || !courseIds.length || !!conflicts.length
            }
            onClick={() => {
              if (!review) setReview(true);
              else {
                assign(targets, courseIds);
                close();
              }
            }}
          >
            {review ? "Confirm preview assignments" : "Review assignments"}
          </button>
        </div>
      </Dialog>
    );

  if (action.kind === "renew")
    return (
      <Dialog title="Review renewal" close={close}>
        <div className="space-y-3">
          <p className={caption}>
            {action.row.course} ·{" "}
            {
              records.students.find(
                (student) => student.id === action.row.studentId,
              )?.name
            }
          </p>
          <dl className="grid grid-cols-2 gap-2 text-sm">
            <dt>Current expiry</dt>
            <dd>{prettyDate(action.row.expires)}</dd>
            <dt>Proposed expiry</dt>
            <dd>{prettyDate(renewalExpiry(action.row.expires, today))}</dd>
          </dl>
          <p className={caption}>
            This 12-month preview renewal keeps lesson progress, assessment
            results and certificates.
          </p>
          <button
            type="button"
            className={primary}
            onClick={() => {
              renew(action.row);
              close();
            }}
          >
            Confirm preview renewal
          </button>
        </div>
      </Dialog>
    );

  if (action.kind === "status" || action.kind === "reset") {
    const nextStatus = action.kind === "status" ? action.status : undefined;
    const title =
      action.kind === "reset"
        ? "Prepare password reset"
        : nextStatus === "Archived"
          ? "Archive student"
          : nextStatus === "Suspended"
            ? "Suspend student"
            : "Reactivate student";
    return (
      <Dialog title={title} close={close}>
        <p className={caption}>
          {action.student.name} ·{" "}
          {action.student.schoolId ? "School account" : "Personal account"}
        </p>
        <p className={caption + " mt-2"}>
          {nextStatus
            ? "Enrolments, learning records and certificates are retained in this preview."
            : "Prepare an example assisted reset request. The preview contains no passwords and sends no messages."}
        </p>
        <button
          type="button"
          className={primary + " mt-4"}
          onClick={() => {
            if (nextStatus)
              saveStudent({ ...action.student, status: nextStatus });
            else notify("Sample password reset request prepared.");
            close();
          }}
        >
          {nextStatus ? "Confirm preview change" : "Prepare sample request"}
        </button>
      </Dialog>
    );
  }

  if (action.kind === "student") {
    const current = action.student;
    const isSchool = type === "School";
    function submit(event: FormEvent<HTMLFormElement>) {
      event.preventDefault();
      const form = new FormData(event.currentTarget);
      const student = {
        id: current?.id ?? crypto.randomUUID(),
        status: current?.status ?? ("Active" as const),
        name: token(form, "name"),
        schoolId: isSchool ? schoolId : "",
        username: token(form, "username"),
        grade: isSchool ? token(form, "grade") : "",
        section: isSchool ? token(form, "section") : "",
        roll: isSchool ? token(form, "roll") : "",
      };
      const others = records.students.filter((item) => item.id !== student.id);
      if (
        !student.name ||
        !student.username ||
        (isSchool && (!student.schoolId || !student.grade || !student.section))
      ) {
        setError("Complete the required details.");
        return;
      }
      if (
        others.some(
          (item) =>
            item.username.toLowerCase() === student.username.toLowerCase(),
        ) ||
        (isSchool && studentExists(others, student))
      ) {
        setError("A matching student or sign-in identifier already exists.");
        return;
      }
      if (isSchool && !activeSchool(student.schoolId) && !current) {
        setError("Select an active school.");
        return;
      }
      saveStudent(student);
      close();
    }
    return (
      <Dialog
        title={current ? "Correct student profile" : "Create student preview"}
        close={close}
      >
        <form className="space-y-3" onSubmit={submit}>
          {!current && (
            <Select
              label="Account type"
              value={type}
              options={["Personal", "School"]}
              onChange={setType}
            />
          )}
          <Field label="Full name">
            <input
              className={control}
              name="name"
              defaultValue={current?.name}
              maxLength={100}
              required
            />
          </Field>
          <Field label={isSchool ? "Assigned username" : "Fictional email"}>
            <input
              className={control}
              key={type}
              name="username"
              type={isSchool ? "text" : "email"}
              defaultValue={current?.username}
              maxLength={120}
              required
            />
          </Field>
          {isSchool && (
            <>
              {current ? (
                <p className={caption}>
                  {
                    records.schools.find(
                      (school) => school.id === current.schoolId,
                    )?.name
                  }
                </p>
              ) : (
                <Select
                  label="School"
                  value={schoolId}
                  onChange={setSchool}
                  all="Choose a school"
                  options={records.schools
                    .filter((school) => school.status === "Active")
                    .map((school) => [school.id, school.name])}
                />
              )}
              <div className="grid gap-3 sm:grid-cols-3">
                {(
                  [
                    ["Class", "grade"],
                    ["Section", "section"],
                    ["Roll number", "roll"],
                  ] as const
                ).map(([label, key]) => (
                  <Field key={key} label={label}>
                    <input
                      className={control}
                      name={key}
                      defaultValue={current?.[key]}
                      required={key !== "roll"}
                      maxLength={32}
                    />
                  </Field>
                ))}
              </div>
            </>
          )}
          {error && (
            <p role="alert" className="text-sm text-red-800">
              {error}
            </p>
          )}
          <button className={primary}>
            {current ? "Save preview correction" : "Create sample student"}
          </button>
        </form>
      </Dialog>
    );
  }

  const current = action.school;
  const manageAdmin = action.kind === "school-admin";
  function submitSchool(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const id = current?.id ?? token(form, "id").toLowerCase();
    const school = {
      id,
      name: manageAdmin ? current!.name : token(form, "name"),
      coordinator: manageAdmin
        ? current!.coordinator
        : token(form, "coordinator"),
      email: manageAdmin ? current!.email : token(form, "email"),
      administrator:
        manageAdmin || !current
          ? token(form, "administrator")
          : current.administrator,
      status: (manageAdmin
        ? token(form, "status")
        : (current?.status ?? "Active")) as Status,
      commercialReference: current?.commercialReference ?? "",
    };
    if (
      !school.name ||
      !school.coordinator ||
      !school.administrator ||
      !school.email ||
      records.schools.some(
        (other) =>
          other.id !== current?.id &&
          (other.id === id ||
            other.administrator.toLowerCase() ===
              school.administrator.toLowerCase()),
      )
    ) {
      setError(
        "Check the details. School ID and administrator username must be unique.",
      );
      return;
    }
    saveSchool(school);
    close();
  }
  return (
    <Dialog
      title={
        manageAdmin
          ? "Manage school administrator"
          : current
            ? "Correct school profile"
            : "Create school preview"
      }
      close={close}
    >
      <form className="space-y-3" onSubmit={submitSchool}>
        {!current && (
          <Field label="School ID">
            <input
              className={control}
              name="id"
              pattern="[A-Za-z0-9\-]+"
              maxLength={24}
              required
            />
          </Field>
        )}
        {!manageAdmin && (
          <>
            <Field label="School name">
              <input
                className={control}
                name="name"
                defaultValue={current?.name}
                maxLength={100}
                required
              />
            </Field>
            <Field label="Coordinator name">
              <input
                className={control}
                name="coordinator"
                defaultValue={current?.coordinator}
                maxLength={100}
                required
              />
            </Field>
            <Field label="Coordinator email">
              <input
                className={control}
                name="email"
                type="email"
                defaultValue={current?.email}
                maxLength={120}
                required
              />
            </Field>
          </>
        )}
        {(manageAdmin || !current) && (
          <Field label="Administrator username">
            <input
              className={control}
              name="administrator"
              defaultValue={current?.administrator}
              maxLength={100}
              required
            />
          </Field>
        )}
        {manageAdmin && (
          <Field label="Administrator status">
            <select
              name="status"
              className={control}
              defaultValue={current?.status}
            >
              <option>Active</option>
              <option>Suspended</option>
              <option>Archived</option>
            </select>
          </Field>
        )}
        {error && (
          <p role="alert" className="text-sm text-red-800">
            {error}
          </p>
        )}
        <button className={primary}>Save preview school</button>
      </form>
    </Dialog>
  );
}
