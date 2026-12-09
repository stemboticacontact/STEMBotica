"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { RoverDemo } from "@/components/courses/RoverDemo";

type Progress = { completedAt: string | null; attempts: number; bestScore: number | null };
type Workspace =
  | { username: string; role: "trainer"; roster: (Progress & { username: string })[] }
  | { username: string; role: "learner"; progress: null }
  | { username: string; role: "learner"; progress: Progress; lesson: { title: string; sections: { title: string; text: string }[] }; quiz: { prompt: string; options: string[] }[] };

const endpoint = (process.env.NEXT_PUBLIC_BASE_PATH || "") + "/api/lms/";
const button = "min-h-11 rounded-lg bg-brand-primary px-4 py-2 font-semibold text-white disabled:opacity-60";

async function request(path: string, body?: object) {
  const response = await fetch(endpoint + path, body === undefined
    ? { cache: "no-store" }
    : { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  if (!response.headers.get("content-type")?.includes("application/json")) {
    throw new Error("The live LMS server is unavailable at this address.");
  }
  return response;
}

export function RoboticsLms() {
  const [workspace, setWorkspace] = useState<Workspace | null>(null);
  const [stage, setStage] = useState<"loading" | "unavailable" | "sign-in" | "ready">("loading");
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [score, setScore] = useState<number | null>(null);
  const attempt = useRef<{ id: string; answers: string } | null>(null);

  async function refresh() {
    const response = await request("workspace");
    if (response.status === 401) {
      setWorkspace(null);
      setStage("sign-in");
      return;
    }
    if (!response.ok) throw new Error("Unable to load your workspace.");
    setWorkspace(await response.json());
    setStage("ready");
  }

  useEffect(() => {
    void refresh().catch(() => setStage("unavailable"));
  }, []);

  async function run(action: () => Promise<void>) {
    setPending(true);
    setMessage("");
    setError("");
    try { await action(); }
    catch (failure) { setError(failure instanceof Error ? failure.message : "Please try again."); }
    finally { setPending(false); }
  }

  async function post(path: string, body: object) {
    const response = await request(path, body);
    const data = await response.json();
    if (!response.ok) {
      if (response.status === 401 && path !== "login") {
        setWorkspace(null);
        setStage("sign-in");
      }
      throw new Error(data.error || "Please try again.");
    }
    return data;
  }

  function signIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const username = data.get("username");
    const password = data.get("password");
    void run(async () => {
      await post("login", { username, password });
      form.reset();
      setScore(null);
      attempt.current = null;
      await refresh();
    });
  }

  function submitQuiz(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (workspace?.role !== "learner" || !workspace.progress) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const answers = workspace.quiz.map((_, index) => Number(data.get("question-" + index)));
    const signature = JSON.stringify(answers);
    if (attempt.current?.answers !== signature) attempt.current = { id: crypto.randomUUID(), answers: signature };
    const attemptId = attempt.current.id;
    void run(async () => {
      const result = await post("attempt", { answers, attemptId });
      setScore(result.score);
      attempt.current = null;
      form.reset();
      await refresh();
    });
  }

  return (
    <section className="mx-auto max-w-5xl space-y-5 px-4 py-10 sm:px-6">
      <header className="rounded-2xl bg-brand-primary p-6 text-white sm:p-8">
        <p className="mb-2 text-sm font-semibold text-[#cce8d6]">STEMBotica learning workspace</p>
        <h1 className="text-3xl font-bold">Intro to Robotics</h1>
        {workspace && <p className="mt-2">Signed in as {workspace.username} · {workspace.role}</p>}
      </header>
      {stage === "loading" && <p role="status">Opening the learning workspace…</p>}
      {stage === "unavailable" && <div className="rounded-2xl bg-white p-6"><p>The LMS server is unavailable at this address.</p><Link href="/login" className="mt-3 inline-block font-semibold underline">Browse the demo accounts</Link></div>}
      {stage === "sign-in" && <form onSubmit={signIn} className="max-w-lg space-y-4 rounded-2xl bg-white p-6">
        <h2 className="text-xl font-bold text-brand-primary">Pilot sign-in</h2>
        <p className="text-sm">Use the account supplied by your STEMBotica coordinator.</p>
        <label className="block font-semibold">Username<input name="username" autoComplete="username" required maxLength={100} className="mt-1 block w-full rounded-lg border border-slate-300 p-2" /></label>
        <label className="block font-semibold">Password<input name="password" type="password" autoComplete="current-password" required maxLength={256} className="mt-1 block w-full rounded-lg border border-slate-300 p-2" /></label>
        <button className={button} disabled={pending}>Sign in</button>
      </form>}
      {stage === "ready" && workspace && <button type="button" disabled={pending} className="font-semibold text-brand-primary underline" onClick={() => void run(async () => { await post("logout", {}); setScore(null); attempt.current = null; await refresh(); })}>Sign out</button>}
      {error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-900">{error}</p>}
      {message && <p role="status" className="rounded-lg bg-brand-primary-light p-3">{message}</p>}
      {workspace?.role === "trainer" && <section className="space-y-4 rounded-2xl bg-white p-6">
        <h2 className="text-xl font-bold">Assigned learners</h2>
        <button type="button" className={button} disabled={pending} onClick={() => void run(async () => { await refresh(); setMessage("Progress refreshed."); })}>Refresh progress</button>
        {workspace.roster.length ? <ul className="divide-y">{workspace.roster.map(learner => <li className="py-3" key={learner.username}>
          <p className="font-semibold">{learner.username}</p><p className="text-sm">{learner.completedAt ? "Lesson completed" : "Lesson incomplete"} · {learner.attempts} quiz attempts{learner.bestScore !== null && ` · Best score ${learner.bestScore}/5`}</p>
        </li>)}</ul> : <p>No learners are assigned to you yet.</p>}
      </section>}
      {workspace?.role === "learner" && !workspace.progress && <p className="rounded-2xl bg-white p-6">Your account is ready. Ask your coordinator to enroll you in Intro to Robotics.</p>}
      {workspace?.role === "learner" && workspace.progress && <>
        <section className="space-y-4 rounded-2xl bg-white p-6">
          <h2 className="text-xl font-bold">{workspace.lesson.title}</h2>
          {workspace.lesson.sections.map(section => <div key={section.title}><h3 className="font-semibold">{section.title}</h3><p>{section.text}</p></div>)}
          <RoverDemo />
          {workspace.progress.completedAt ? <p className="font-semibold text-brand-primary">Lesson completed</p> : <button type="button" className={button} disabled={pending} onClick={() => void run(async () => { await post("complete", {}); await refresh(); setMessage("Lesson completion saved."); })}>Mark lesson complete</button>}
        </section>
        <section className="space-y-4 rounded-2xl bg-white p-6">
          <h2 className="text-xl font-bold">Lesson quiz</h2>
          <p>{workspace.progress.attempts} saved attempts{workspace.progress.bestScore !== null && ` · Best score ${workspace.progress.bestScore}/5`}</p>
          {score !== null && <p role="status" className="font-semibold text-brand-primary">Latest score {score}/5</p>}
          {workspace.progress.completedAt ? <form onSubmit={submitQuiz} className="space-y-4">
            {workspace.quiz.map((question, index) => <fieldset key={question.prompt} className="rounded-lg border border-slate-200 p-3">
              <legend className="px-1 font-semibold">{index + 1}. {question.prompt}</legend>
              {question.options.map((option, choice) => <label className="flex min-h-9 items-center gap-2" key={option}>
                <input required type="radio" name={`question-${index}`} value={choice} />{option}
              </label>)}
            </fieldset>)}
            <button className={button} disabled={pending}>Submit quiz</button>
          </form> : <p>Complete the lesson to unlock the quiz.</p>}
        </section>
      </>}
    </section>
  );
}
