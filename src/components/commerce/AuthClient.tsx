"use client";

import { siteStyles } from "@/lib/siteStyles";
import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { demoPassword, setDemoRole } from "@/lib/demo-session";
import { workspaceHref, workspaceIds, workspaces } from "@/data/workspaces";

const inputStyle = "mt-1 block min-h-12 w-full rounded-xl border border-slate-300 px-3 text-base";

export function AuthClient() {
  const router = useRouter();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [visible, setVisible] = useState(false);
  const [error, setError] = useState("");

  function signIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const username = identifier.trim().toLowerCase();
    const role = workspaceIds.find(id => username === id || username === id + "@example.test");
    if (!role || password !== demoPassword) {
      setError("That username or password does not match a demo account.");
      return;
    }
    try {
      setDemoRole(role);
      router.replace(workspaceHref(role));
    } catch {
      setError("This browser is blocking the demo session. Allow session storage and try again.");
    }
  }

  return (
    <div className="min-w-0 bg-white p-5 sm:p-8">
      <h1 className={`${siteStyles.pageTitle} text-brand-primary`}>Sign in to STEMBotica</h1>
      <p className="mt-2 text-sm text-slate-600">Demo access · Use the sample credentials below.</p>
      <form onSubmit={signIn} className="mt-6 space-y-4">
        <label className="block text-sm font-semibold">Email or username
          <input required autoComplete="off" autoCapitalize="none" spellCheck={false} value={identifier} onChange={event => setIdentifier(event.target.value)} className={inputStyle} />
        </label>
        <div>
          <label htmlFor="demo-password" className="text-sm font-semibold">Password</label>
          <div className="relative">
            <input id="demo-password" required autoComplete="off" type={visible ? "text" : "password"} value={password} onChange={event => setPassword(event.target.value)} className={inputStyle + " pr-20"} />
            <button type="button" onClick={() => setVisible(!visible)} className="absolute inset-y-1 right-1 min-w-14 rounded-lg px-2 text-sm font-semibold text-brand-primary underline">{visible ? "Hide" : "Show"}<span className="sr-only"> password</span></button>
          </div>
        </div>
        {error && <p role="alert" className="text-sm font-semibold text-red-800">{error}</p>}
        <button className="min-h-12 w-full rounded-xl bg-brand-primary px-5 text-sm font-bold text-white hover:bg-brand-primary-dark">Sign in</button>
      </form>
      <details className="mt-6 rounded-xl bg-brand-primary-light p-4 text-sm">
        <summary className="cursor-pointer font-semibold text-brand-primary">Try a demo account</summary>
        <p className="mt-3 text-slate-700">Choose an account to fill in the sample credentials, then select Sign in.</p>
        <ul className="mt-3 grid grid-cols-2 gap-2">
          {workspaceIds.map(role => <li key={role}>
            <button type="button" onClick={() => { setIdentifier(role); setPassword(demoPassword); setVisible(false); setError(""); }} className="min-h-11 w-full rounded-lg border border-brand-primary/20 bg-white px-2 text-sm font-semibold text-brand-primary hover:border-brand-primary">{workspaces[role].title}</button>
          </li>)}
        </ul>
      </details>
    </div>
  );
}
