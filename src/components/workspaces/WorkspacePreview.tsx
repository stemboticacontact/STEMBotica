"use client";

import { siteStyles } from "@/lib/siteStyles";
import { useEffect, useState } from "react";
import { PurchasedAccess } from "./PurchasedAccess";
import { useRouter, useSearchParams } from "next/navigation";
import { clearDemoRole } from "@/lib/demo-session";
import { ArrowLeft, ArrowRight, CheckCircle2, LayoutDashboard } from "lucide-react";
import { workspaces, type WorkspaceId, type WorkspaceSection } from "@/data/workspaces";

export function WorkspacePreview({ role }: { role: WorkspaceId }) {
  const router = useRouter();
  const workspace = workspaces[role];
  const [activeSection, setActiveSection] = useState<number | null>(null);
  const params=useSearchParams();
  useEffect(()=>{
    const index=workspace.sections.findIndex(s=>s.title===params.get("section"));
    setActiveSection(index<0?null:index);
    setNotice("");
  },[params,workspace]);
  const [changes, setChanges] = useState<Record<string, string>>({});
  const [notice, setNotice] = useState("");
  const section: WorkspaceSection | undefined =
    activeSection === null ? undefined : workspace.sections[activeSection];

  function navigate(index: number | null) {
    setActiveSection(index);
    setNotice("");
  }

  return (
    <section className={`${siteStyles.spacing} ${siteStyles.container}`}>
      <button type="button" onClick={() => { clearDemoRole(); router.replace("/login"); }} className="inline-flex items-center gap-2 text-sm font-semibold text-brand-primary underline">
        <ArrowLeft className="size-4" aria-hidden="true" /> Sign out
      </button>
      <header className="mt-5 rounded-2xl bg-brand-primary p-5 text-white sm:p-8">
        <p className="text-xs font-semibold text-[#cee3d3]">Demo workspace · Sample records</p>
        <h1 className={`${siteStyles.pageTitle} mt-2`}>{workspace.title}</h1>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#eaf0e9] sm:text-base">{workspace.description}</p>
      </header>
      {(role === "school-admin" || role === "student" || role === "parent") && <PurchasedAccess school={role === "school-admin"}/>}
      <div className="mt-6 grid items-start gap-5 lg:grid-cols-[13rem_minmax(0,1fr)]">
        <nav aria-label={`${workspace.title} sections`} className={`${siteStyles.card} flex flex-wrap gap-2 p-3 lg:flex-col`}>
          {[{ title: "Overview" }, ...workspace.sections].map(({ title }, position) => {
            const index = position === 0 ? null : position - 1;
            return (
              <button key={title} type="button" aria-current={activeSection === index ? "page" : undefined} onClick={() => navigate(index)}
                className={`flex min-h-11 cursor-pointer items-center gap-2 rounded-xl px-3 text-left text-sm font-semibold ${activeSection === index ? "bg-brand-primary text-white" : "text-brand-primary hover:bg-brand-primary-light"}`}>
                {index === null && <LayoutDashboard className="size-4" aria-hidden="true" />}
                {title}
              </button>
            );
          })}
        </nav>
        <div className={`${siteStyles.card} ${siteStyles.cardPadding} min-w-0`}>
          <h2 className={`${siteStyles.cardHeading} text-brand-primary`}>{section?.title ?? "Overview"}</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            {section?.description ?? "Select a section to see its sample records and available actions."}
          </p>
          {section ? (
            <ul className="mt-5 divide-y divide-brand-primary/10 rounded-xl border border-brand-primary/15">
              {section.rows.map(([name, detail, initialStatus]) => {
                const key = `${section.title}:${name}`;
                const status = changes[key] ?? initialStatus;
                const action = section.action;
                const inactive = ["Reviewed", "Revoked", "Inactive"].includes(initialStatus);
                return (
                  <li key={name} className="flex flex-col items-start gap-3 p-4 sm:flex-row sm:items-center">
                    <div className="min-w-0 flex-1">
                      <h3 className="text-sm font-semibold text-slate-900">{name}</h3>
                      <p className="mt-1 text-sm text-slate-600">{detail}</p>
                    </div>
                    <span className="rounded-full bg-brand-primary-light px-3 py-1 text-xs font-semibold text-brand-primary">{status}</span>
                    {action && status !== action[1] && !inactive && (
                      <button type="button" onClick={() => {
                        setChanges((current) => ({ ...current, [key]: action[1] }));
                        setNotice(`${name} · ${action[1]}`);
                      }} className="min-h-10 cursor-pointer rounded-lg border border-brand-primary/25 px-3 text-sm font-semibold text-brand-primary hover:bg-brand-primary-light">
                        {action[0]}<span className="sr-only"> for {name}</span>
                      </button>
                    )}
                  </li>
                );
              })}
            </ul>
          ) : (
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {workspace.sections.map((item, index) => (
                <button type="button" key={item.title} onClick={() => navigate(index)} className="cursor-pointer rounded-xl border border-brand-primary/15 p-4 text-left hover:bg-brand-primary-light">
                  <span className="flex items-center justify-between gap-2 font-semibold text-brand-primary">{item.title}<ArrowRight className="size-4" aria-hidden="true" /></span>
                  <span className="mt-2 block text-sm text-slate-600">{item.description}</span>
                </button>
              ))}
            </div>
          )}
          <div role="status">
            {notice && <p className="mt-4 flex items-center gap-2 text-sm font-semibold text-brand-green"><CheckCircle2 className="size-4" aria-hidden="true" />{notice}</p>}
          </div>
        </div>
      </div>
    </section>
  );
}
