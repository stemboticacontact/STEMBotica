"use client";
import { siteStyles } from "@/lib/siteStyles";
import { useState } from "react";
import { siteConfig } from "@/data/site";

export function TeachingEnquiry() {
  const [method,setMethod] = useState("Live online classes");
  const [details,setDetails] = useState("");
  const message = `Hello STEMBotica, I would like to enquire about ${method}. ${details}`.trim();
  return <section className={`${siteStyles.card} ${siteStyles.cardPadding} space-y-3`}><h2 className={siteStyles.cardHeading}>Enquire about teaching options</h2>
    <label className="block">Preferred format<select value={method} onChange={e=>setMethod(e.target.value)} className="block w-full rounded border p-2">{["Live online classes","In-person workshop","Self-paced learning","Another teaching format"].map(value=><option key={value}>{value}</option>)}</select></label>
    <label className="block">What would you like to learn?<textarea className="block w-full rounded border p-2" value={details} maxLength={500} onChange={e=>setDetails(e.target.value)}/></label>
    <a className="inline-block rounded-lg bg-brand-primary px-4 py-2 text-white" href={siteConfig.contact.whatsappUrl+"?text="+encodeURIComponent(message)}>Continue on WhatsApp</a>
  </section>;
}
