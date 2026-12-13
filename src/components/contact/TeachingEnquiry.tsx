"use client";

import { ArrowUpRight, BookOpen, Laptop, MessageCircle, Wrench } from "lucide-react";
import { useState } from "react";
import { siteConfig } from "@/data/site";
import { siteStyles } from "@/lib/siteStyles";

const formats = [
  { label: "Live online classes", icon: Laptop },
  { label: "In-person workshop", icon: Wrench },
  { label: "Self-paced learning", icon: BookOpen },
  { label: "Another teaching format", icon: MessageCircle },
];

const detailsLimit = 500;

export function TeachingEnquiry() {
  const [method, setMethod] = useState(formats[0].label);
  const [details, setDetails] = useState("");
  const message = `Hello STEMBotica, I would like to enquire about ${method}. ${details.trim()}`.trim();

  return (
    <section aria-labelledby="teaching-enquiry" className={`${siteStyles.card} ${siteStyles.cardPadding}`}>
      <div className="flex items-start gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-secondary-light text-brand-primary">
          <BookOpen aria-hidden="true" className="size-5" />
        </span>
        <div>
          <h2 id="teaching-enquiry" className={`${siteStyles.cardHeading} text-brand-primary`}>Enquire about teaching options</h2>
          <p className="mt-1 text-sm leading-relaxed text-slate-600">
            Choose how you’d like to learn and add any details you want to share.
          </p>
        </div>
      </div>

      <fieldset className="mt-5 min-w-0">
        <legend className="text-sm font-semibold text-brand-primary">Preferred format</legend>
        <div className="mt-2 grid gap-2 min-[480px]:grid-cols-2">
          {formats.map(({ label, icon: Icon }) => (
            <label key={label} className="flex min-h-12 cursor-pointer items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:border-brand-green has-checked:border-brand-green has-checked:bg-brand-secondary-light has-checked:text-brand-primary">
              <input
                type="radio"
                name="teaching-format"
                value={label}
                checked={method === label}
                onChange={() => setMethod(label)}
                className="size-4 shrink-0 accent-brand-green"
              />
              <Icon aria-hidden="true" className="size-4 shrink-0 text-brand-green" />
              <span>{label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-5">
        <label htmlFor="teaching-details" className="text-sm font-semibold text-brand-primary">
          What would you like to learn? <span className="font-normal text-slate-600">(optional)</span>
        </label>
        <textarea
          id="teaching-details"
          aria-describedby="teaching-details-limit"
          className="mt-2 block w-full resize-y rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900"
          value={details}
          maxLength={detailsLimit}
          rows={3}
          placeholder="For example, a beginner robotics workshop for our school."
          onChange={(event) => setDetails(event.target.value)}
        />
        <p id="teaching-details-limit" className="mt-1.5 text-right text-xs tabular-nums text-slate-600">
          {details.length} / {detailsLimit} characters
        </p>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-slate-200 pt-4">
        <a
          aria-describedby="teaching-whatsapp-help"
          className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-brand-primary px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-primary-dark min-[480px]:w-auto"
          href={`${siteConfig.contact.whatsappUrl}?text=${encodeURIComponent(message)}`}
        >
          Continue on WhatsApp <ArrowUpRight aria-hidden="true" className="size-4" />
        </a>
        <p id="teaching-whatsapp-help" className="text-xs leading-relaxed text-slate-600">
          Review your draft in WhatsApp before sending.
        </p>
      </div>
    </section>
  );
}
