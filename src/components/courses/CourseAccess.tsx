"use client";

import {supportLink} from "@/lib/support";
import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { activeAccess } from "@/lib/courseAccess";
import { release } from "@/data/release";
import dynamic from "next/dynamic";
import { formatINR } from "@/lib/format";

const CoursePurchasePreview = process.env.NEXT_PUBLIC_STUDENT_PREVIEW === "true"
  ? dynamic(() => import("@/components/commerce/CoursePurchasePreview").then((module) => module.CoursePurchasePreview), { ssr: false })
  : null;

const action =
  "inline-flex min-h-11 items-center justify-center gap-1 rounded-xl px-3 text-center text-sm font-semibold";
const primary = action + " bg-brand-accent text-[#182c26] hover:bg-[#ff923f]";
const secondary = action + " border border-brand-secondary text-brand-primary hover:bg-brand-primary-light";
type Offer = { id: string; price?: number };

export function KitPurchase({ id, price }: Offer) {
  if (!release.shipping || !release.kitOrdering || !release.pricing || price == null) return null;
  return (
    <a className={primary} href={`/cart/kit/${encodeURIComponent(id)}`}>
      Add to Cart
    </a>
  );
}

export function CourseAccess({ id, slug, price, children }: Offer & { slug:string;children: ReactNode }) {
  const [record, setRecord] = useState<unknown>(null);
  const [ready, setReady] = useState(!release.authentication);
  const access = activeAccess(record, id);
  const key = encodeURIComponent(id);
  useEffect(() => {
    if (!release.authentication) return;
    const controller = new AbortController();
    async function refresh() {
      setReady(false);
      setRecord(null);
      try {
        const response = await fetch(`/api/enrolments/${key}`, {
          credentials: "same-origin",
          cache: "no-store",
          signal: controller.signal,
        });
        if (response.ok) setRecord(await response.json());
        else if (response.status !== 401 && response.status !== 404) return;
        setReady(true);
      } catch {
        /* Fail closed when the service is unavailable. */
      }
    }
    void refresh();
    window.addEventListener("pageshow", refresh);
    return () => {
      controller.abort();
      window.removeEventListener("pageshow", refresh);
    };
  }, [key]);
  const expiry = access?.expiresAt;
  useEffect(() => {
    if (!expiry) return;
    const timer = setInterval(() => {
      if (Date.now() >= Date.parse(expiry)) setRecord(null);
    }, 1000);
    return () => clearInterval(timer);
  }, [expiry]);
  if (CoursePurchasePreview) return (
    <aside className="w-full min-w-0 self-start overflow-hidden rounded-2xl border border-[#dae4da] bg-white shadow-sm lg:col-start-2 lg:row-start-1 lg:row-span-2">
      {children}<CoursePurchasePreview key={slug} slug={slug} />
    </aside>
  );
  const purchasable =
    ready && release.authentication && release.paidEnrolment && release.pricing && price != null;
  const actions = access ? (
    <a className={primary} href={`/learn/${key}/`}>
      {access.progress > 0 ? "Continue Learning" : "Start Learning"}
      <ArrowRight size={16} aria-hidden />
    </a>
  ) : purchasable ? (
    <>
      <a className={primary} href={`/checkout/course/${key}`}>
        Enrol Now
      </a>
      <a className={secondary} href={`/cart/course/${key}`}>
        Add to Cart
      </a>
    </>
  ) : (
    <Link href={supportLink("course",slug)} className={primary}>
      Enquire about this course <ArrowRight size={16} aria-hidden />
    </Link>
  );
  return (
    <>
      <aside className="w-full min-w-0 self-start overflow-hidden rounded-2xl border border-[#dae4da] bg-white shadow-sm lg:sticky lg:top-24 lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:max-h-[calc(100dvh-7rem)] lg:overflow-y-auto">
        {children}
        <div className="space-y-3 p-4 sm:p-5">
          {access ? (
            <div className="space-y-2 text-sm">
              <div className="flex justify-between font-semibold">
                <a className="underline" href={`/learn/${key}/#curriculum`}>
                  Course Curriculum
                </a>
                <span>{access.progress}% complete</span>
              </div>
              <progress
                className="block h-2 w-full accent-brand-green"
                max={100}
                value={access.progress}
                aria-label="Course progress"
              />
              <p>
                Access until {new Date(access.expiresAt).toLocaleDateString("en-IN", { dateStyle: "long" })}
              </p>
            </div>
          ) : (
            <>
              {release.pricing && price != null && <p className="text-xl font-bold">{formatINR(price)}</p>}
              {!purchasable && (
                <p className="text-sm text-slate-600">Online enrolment is currently unavailable.</p>
              )}
            </>
          )}
          <div className="hidden gap-2 lg:grid lg:grid-flow-col">{actions}</div>
        </div>
      </aside>
      <div className="sticky bottom-0 z-20 order-last -mx-4 flex flex-wrap justify-center gap-2 border-t border-brand-secondary bg-white px-3 pt-2 pb-[max(.5rem,env(safe-area-inset-bottom))] shadow-sm sm:mx-0 lg:hidden">
        {actions}
      </div>
    </>
  );
}
