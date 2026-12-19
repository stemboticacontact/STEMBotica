"use client";

import { useSandbox } from "@/lib/useSandbox";
import { siteStyles } from "@/lib/siteStyles";
import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, KeyRound } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { sampleBatchCodes } from "@/data/schools";

export function BatchCodeVerifier() {
  const {testing}=useSandbox();
  return testing ? <Preview/> : null;
}
function Preview(){
  const { applyCouponCode } = useApp();
  const [code, setCode] = useState("");
  const [result, setResult] = useState<{
    valid: boolean;
    message: string;
    percent: number;
  } | null>(null);

  const handleCheck = (e: React.FormEvent) => {
    e.preventDefault();
    setResult(applyCouponCode(code));
  };

  return (
    <div className="rounded-2xl border border-[#A8C6B0] bg-[#EAF0E9] p-6 sm:p-8">
      <div className="flex items-start gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#183D35] text-white">
          <KeyRound className="h-5 w-5" aria-hidden="true" />
        </div>
        <div>
          <h2 className={`${siteStyles.cardHeading} text-slate-900`}>
            Have a School Batch Code?
          </h2>
          <p className="mt-1 text-sm text-slate-700">
            Students from partner schools can verify their batch code here to apply their discount
            before picking a course.
          </p>
        </div>
      </div>

      <form onSubmit={handleCheck} className="mt-5 flex flex-col gap-2.5 sm:flex-row">
        <label htmlFor="batch-code-input" className="sr-only">
          Enter school batch code
        </label>
        <input
          id="batch-code-input"
          type="text"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="Enter batch code (try SCHOOL20 or STEM10)"
          className="min-h-11 min-w-0 flex-1 rounded-xl border border-slate-300 bg-white px-4 text-sm uppercase placeholder:normal-case focus:border-[#183D35] focus:outline-none"
        />
        <button
          type="submit"
          className="min-h-11 rounded-xl bg-[#183D35] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#102D27] cursor-pointer"
        >
          Verify Code
        </button>
      </form>

      {result && (
        <div
          role="status"
          className={`mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl px-4 py-3 text-sm font-medium ${
            result.valid ? "bg-[#EAF3E9] text-[#246447]" : "bg-red-50 text-red-700"
          }`}
        >
          <span>{result.message}</span>
          {result.valid && (
            <Link
              href="/courses"
              className="inline-flex items-center gap-1 font-bold underline"
            >
              Choose a course <ArrowRight className="h-4 w-4" />
            </Link>
          )}
        </div>
      )}

      <div className="mt-4 flex flex-wrap gap-2 text-xs text-slate-600">
        <span>Demo codes:</span>
        {sampleBatchCodes.map((item) => (
          <button
            key={item.code}
            type="button"
            onClick={() => setCode(item.code)}
            className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 font-mono font-semibold text-[#183D35] hover:bg-slate-50 cursor-pointer"
          >
            {item.code} ({item.discount})
          </button>
        ))}
      </div>
    </div>
  );
}
