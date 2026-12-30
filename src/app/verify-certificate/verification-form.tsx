"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { certificateIdPattern, normalizeCertificateId } from "@/lib/certificate-verification";

export function VerificationForm() {
  const params = useSearchParams();
  const query = params.get("id") ?? "";
  const [value, setValue] = useState(query);
  const [submitted, submit] = useState(query);
  const id = normalizeCertificateId(submitted);
  let message = "";
  if (submitted) {
    if (!certificateIdPattern.test(id))
      message = "Enter the certificate ID as printed, including the SB prefix.";
    else if (id.startsWith("SB-DEMO-"))
      message = "This ID belongs to a preview sample and cannot verify a credential.";
    else message = "Verification is currently unavailable. Contact STEMBotica for assistance.";
  }
  return (
    <form
      className="space-y-3"
      onSubmit={(event) => {
        event.preventDefault();
        submit(value.trim() || " ");
      }}
    >
      <label htmlFor="certificate-id" className="block text-sm font-semibold">
        Certificate ID
      </label>
      <div className="flex flex-wrap gap-2">
        <input
          id="certificate-id"
          value={value}
          maxLength={56}
          autoCapitalize="characters"
          spellCheck={false}
          onChange={(e) => setValue(e.target.value)}
          className="min-h-11 min-w-0 flex-1 rounded-xl border border-slate-300 px-3"
          placeholder="SB-…"
        />
        <button className="min-h-11 rounded-xl bg-brand-primary px-4 text-sm font-semibold text-white">
          Check ID
        </button>
      </div>
      <p role="status" className="text-sm text-slate-700">
        {message}
      </p>
    </form>
  );
}
