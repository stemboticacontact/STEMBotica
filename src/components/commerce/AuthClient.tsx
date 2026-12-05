"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Info, LockKeyhole } from "lucide-react";

export function AuthClient() {
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: connect to the course platform / auth later
    setSubmittedNotice(true);
  };

  return (
    <div className="mx-auto max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <div className="flex items-center gap-2.5">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EBF5FA] text-[#08547A]">
          <LockKeyhole className="h-5 w-5" aria-hidden="true" />
        </div>
        <div>
          <h1 className="font-heading text-xl font-bold text-slate-900">
            {mode === "login" ? "Student & Parent Login" : "Create Student Account"}
          </h1>
          <p className="text-xs text-slate-500">UI preview only — no real authentication</p>
        </div>
      </div>

      {/* Mode Switch */}
      <div className="mt-6 grid grid-cols-2 rounded-xl bg-slate-100 p-1 text-sm font-semibold">
        <button
          type="button"
          onClick={() => {
            setMode("login");
            setSubmittedNotice(false);
          }}
          className={`min-h-10 rounded-lg transition-colors cursor-pointer ${
            mode === "login" ? "bg-white text-[#08547A] shadow-xs" : "text-slate-600"
          }`}
        >
          Login
        </button>
        <button
          type="button"
          onClick={() => {
            setMode("signup");
            setSubmittedNotice(false);
          }}
          className={`min-h-10 rounded-lg transition-colors cursor-pointer ${
            mode === "signup" ? "bg-white text-[#08547A] shadow-xs" : "text-slate-600"
          }`}
        >
          Sign Up
        </button>
      </div>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        {mode === "signup" && (
          <>
            <div>
              <label htmlFor="auth-student" className="block text-xs font-semibold text-slate-700">
                Student Name
              </label>
              <input
                id="auth-student"
                type="text"
                required
                placeholder="Student full name"
                className="mt-1 min-h-11 w-full rounded-xl border border-slate-300 px-3.5 text-sm focus:border-[#08547A] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="auth-parent" className="block text-xs font-semibold text-slate-700">
                Parent Email (Parental Consent)
              </label>
              <input
                id="auth-parent"
                type="email"
                required
                placeholder="parent@example.com"
                className="mt-1 min-h-11 w-full rounded-xl border border-slate-300 px-3.5 text-sm focus:border-[#08547A] focus:outline-none"
              />
            </div>
          </>
        )}

        <div>
          <label htmlFor="auth-email" className="block text-xs font-semibold text-slate-700">
            Email or Phone
          </label>
          <input
            id="auth-email"
            type="text"
            required
            placeholder="student@example.com"
            className="mt-1 min-h-11 w-full rounded-xl border border-slate-300 px-3.5 text-sm focus:border-[#08547A] focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="auth-password" className="block text-xs font-semibold text-slate-700">
            Password
          </label>
          <input
            id="auth-password"
            type="password"
            required
            placeholder="••••••••"
            className="mt-1 min-h-11 w-full rounded-xl border border-slate-300 px-3.5 text-sm focus:border-[#08547A] focus:outline-none"
          />
        </div>

        <button
          type="submit"
          className="min-h-12 w-full rounded-xl bg-[#08547A] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#06405E] cursor-pointer"
        >
          {mode === "login" ? "Login to Learning Portal" : "Create Account"}
        </button>
      </form>

      {submittedNotice && (
        <div
          role="status"
          className="mt-4 flex items-start gap-2 rounded-xl border border-[#BBDFF0] bg-[#EBF5FA] p-3 text-xs text-[#08547A]"
        >
          <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>
            Auth is disabled in this frontend build (
            <code>{"// TODO: connect to the course platform / auth later"}</code>). Use the button
            below to preview the student dashboard.
          </span>
        </div>
      )}

      <div className="mt-6 border-t border-slate-100 pt-5 text-center">
        <Link
          href="/dashboard"
          className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-[#F2541B] bg-[#FFF1EC] px-4 py-2.5 text-sm font-semibold text-[#C23B0A] hover:bg-[#F2541B] hover:text-white transition-colors"
        >
          <span>Preview &ldquo;My Courses&rdquo; Dashboard (Mock)</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
