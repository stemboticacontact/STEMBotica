"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, Package, ShieldCheck, Truck } from "lucide-react";
import type { KitBundleItem } from "@/data/kits";
import { formatINR } from "@/lib/format";
import { useApp } from "@/context/AppContext";
import { Badge } from "@/components/ui/Badge";

export function KitBundleCard({ kit }: { kit: KitBundleItem }) {
  const { addToCart } = useApp();

  const handleAddBundle = () => {
    addToCart({
      id: kit.id,
      itemType: "kit",
      slug: kit.linkedCourseSlug,
      title: `${kit.linkedCourseTitle} (Course + Kit)`,
      purchaseMode: "course-kit",
      unitPrice: kit.bundlePrice,
      kitName: kit.name,
    });
  };

  return (
    <article className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-shadow hover:shadow-md">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Badge variant={kit.badgeColor}>{kit.classRange}</Badge>
        <Badge variant="neutral">{kit.level}</Badge>
      </div>

      <div className="mt-4 flex items-start gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EBF5FA] text-[#08547A]">
          <Package className="h-6 w-6" aria-hidden="true" />
        </div>
        <div>
          <h2 className="font-heading text-lg font-bold text-slate-900 sm:text-xl">
            {kit.name}
          </h2>
          <p className="mt-1 text-sm text-slate-600">{kit.tagline}</p>
        </div>
      </div>

      <div className="mt-5 rounded-xl bg-slate-50 p-4">
        <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
          What&apos;s Inside the Box
        </p>
        <ul className="mt-2.5 space-y-1.5 text-sm text-slate-700">
          {kit.contents.map((item) => (
            <li key={item} className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#167F2E]" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-4 space-y-1.5 text-xs text-slate-600">
        <p className="flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 shrink-0 text-[#167F2E]" aria-hidden="true" />
          <span>{kit.safetyNote}</span>
        </p>
        <p className="flex items-center gap-2">
          <Truck className="h-4 w-4 shrink-0 text-[#08547A]" aria-hidden="true" />
          <span>{kit.deliveryEstimate}</span>
        </p>
      </div>

      <div className="mt-5 border-t border-slate-100 pt-4">
        <p className="text-xs text-slate-500">Linked Online Course:</p>
        <Link
          href={`/courses/${kit.linkedCourseSlug}`}
          className="mt-0.5 inline-flex items-center gap-1 text-sm font-semibold text-[#08547A] hover:text-[#F2541B]"
        >
          <span>{kit.linkedCourseTitle}</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>

      <div className="mt-auto flex flex-col gap-3 pt-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs text-slate-500">
            Kit only: <span className="font-semibold text-slate-700">{formatINR(kit.kitOnlyPrice)}</span> (Placeholder)
          </p>
          <p className="font-heading text-2xl font-bold text-[#08547A]">
            {formatINR(kit.bundlePrice)}{" "}
            <span className="text-xs font-medium text-[#167F2E]">Course + Kit Bundle</span>
          </p>
        </div>

        <button
          type="button"
          onClick={handleAddBundle}
          className="min-h-11 rounded-xl bg-[#F2541B] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#D9440E] cursor-pointer"
        >
          Add Bundle to Cart
        </button>
      </div>
    </article>
  );
}
