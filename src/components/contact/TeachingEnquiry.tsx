"use client";
import { useState } from "react";
import { siteConfig } from "@/data/site";

export function TeachingEnquiry() {
  const [method,setMethod] = useState("Live online classes");
  const [details,setDetails] = useState("");
  const message = `Hello STEMBotica, I would like to enquire about ${method}. ${details}`.trim();
  return <section className="mt-6 space-y-3 rounded-2xl border bg-white p-6"><h2 className="text-lg font-bold">Enquire about teaching options</h2>
    <label className="block">Preferred format<select value={method} onChange={e=>setMethod(e.target.value)} className="block w-full rounded border p-2">{["Live online classes","In-person workshop","Self-paced learning","Another teaching format"].map(value=><option key={value}>{value}</option>)}</select></label>
    <label className="block">What would you like to learn?<textarea className="block w-full rounded border p-2" value={details} maxLength={500} onChange={e=>setDetails(e.target.value)}/></label>
    <a className="inline-block rounded-lg bg-brand-primary px-4 py-2 text-white" href={siteConfig.contact.whatsappUrl+"?text="+encodeURIComponent(message)}>Continue on WhatsApp</a>
  </section>;
}
