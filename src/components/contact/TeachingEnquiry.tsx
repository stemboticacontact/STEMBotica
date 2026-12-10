"use client";

import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { siteConfig } from "@/data/site";
import { siteStyles } from "@/lib/siteStyles";

const formats = [
  "Live online classes",
  "In-person workshop",
  "Self-paced learning",
  "Another teaching format",
];

const fieldClassName = "mt-1.5 block w-full rounded-lg border border-slate-400 bg-white px-3 py-2.5 text-sm text-slate-900";

export function TeachingEnquiry() {
  const [method, setMethod] = useState(formats[0]);
  const [details, setDetails] = useState("");
  const message = `Hello STEMBotica, I would like to enquire about ${method}. ${details.trim()}`.trim();

  return (
    <section aria-labelledby="teaching-enquiry" className={`${siteStyles.card} ${siteStyles.cardPadding}`}>
      <h2 id="teaching-enquiry" className={`${siteStyles.cardHeading} text-brand-primary`}>Enquire about teaching options</h2>
      <p className={siteStyles.cardBody}>
        Choose a format and add any details you’d like to share. You’ll be able to review your message in WhatsApp before sending it.
      </p>

      <div className="mt-4 space-y-4">
        <div>
          <label htmlFor="teaching-format" className="text-sm font-semibold text-brand-primary">Preferred format</label>
          <select id="teaching-format" value={method} onChange={(event) => setMethod(event.target.value)} className={`${fieldClassName} min-h-11`}>
            {formats.map((format) => <option key={format}>{format}</option>)}
          </select>
        </div>

        <div>
          <label htmlFor="teaching-details" className="text-sm font-semibold text-brand-primary">
            What would you like to learn? <span className="font-normal text-slate-600">(optional)</span>
          </label>
          <textarea
            id="teaching-details"
            className={`${fieldClassName} resize-y`}
            value={details}
            maxLength={500}
            rows={3}
            placeholder="For example, a beginner robotics workshop for our school."
            onChange={(event) => setDetails(event.target.value)}
          />
        </div>

        <a
          className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-brand-primary px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-primary-dark"
          href={`${siteConfig.contact.whatsappUrl}?text=${encodeURIComponent(message)}`}
        >
          Continue on WhatsApp <ArrowUpRight aria-hidden="true" className="size-4" />
        </a>
      </div>
    </section>
  );
}
