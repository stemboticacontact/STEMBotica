"use client";
import { useSandbox } from "@/lib/useSandbox";
import { kitCategories } from "@/data/catalogue";

import { siteStyles } from "@/lib/siteStyles";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Package, ShieldCheck, Truck } from "lucide-react";
import type { KitBundleItem } from "@/data/kits";
import { formatINR } from "@/lib/format";
import { useApp } from "@/context/AppContext";
import { Badge } from "@/components/ui/Badge";

export function KitBundleCard({ kit }: { kit: KitBundleItem }) {
  const {testing} = useSandbox();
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
    <article id={kit.id} className={`${siteStyles.card} ${siteStyles.cardPadding} flex flex-col transition-shadow hover:shadow-md`}>
      <Image src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/${kit.linkedCourseSlug}-v2.webp`} alt={`Illustrative project made with ${kit.name}`} width={600} height={600} className="mb-5 aspect-[16/9] w-full rounded-xl object-cover"/>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Badge variant="neutral">{kit.level}</Badge>
      </div>

      <div className="mt-4 flex items-start gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EAF0E9] text-[#183D35]">
          <Package className="h-6 w-6" aria-hidden="true" />
        </div>
        <div>
          <h2 className={`${siteStyles.cardHeading} text-slate-900`}>
            {kit.name}
          </h2>
          <p className="mt-1 text-sm text-slate-600">{kitCategories[kit.id]} · Component guide</p>
        </div>
      </div>

      <div className="mt-5 rounded-xl bg-slate-50 p-4">
        <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
          Example components
        </p>
        <ul className="mt-2.5 space-y-1.5 text-sm text-slate-700">
          {kit.contents.map((item) => (
            <li key={item} className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#246447]" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {testing && <div className="mt-4 space-y-1.5 text-xs text-slate-600">
        <p className="flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 shrink-0 text-[#246447]" aria-hidden="true" />
          <span>{kit.safetyNote}</span>
        </p>
        <p className="flex items-center gap-2">
          <Truck className="h-4 w-4 shrink-0 text-[#183D35]" aria-hidden="true" />
          <span>{kit.deliveryEstimate}</span>
        </p>
      </div>}

      <div className="mt-5 border-t border-slate-100 pt-4">
        <p className="text-xs text-slate-500">Linked Online Course:</p>
        <Link
          href={`/courses/${kit.linkedCourseSlug}`}
          className="mt-0.5 inline-flex items-center gap-1 text-sm font-semibold text-[#183D35] hover:text-[#C44D08]"
        >
          <span>{kit.linkedCourseTitle}</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>

      {testing ? <div className="mt-auto flex flex-col gap-3 pt-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs text-slate-500">
            Kit only: <span className="font-semibold text-slate-700">{formatINR(kit.kitOnlyPrice)}</span> (Placeholder)
          </p>
          <p className="font-heading text-2xl font-bold text-[#183D35]">
            {formatINR(kit.bundlePrice)}{" "}
            <span className="text-xs font-medium text-[#246447]">Course + Kit Bundle</span>
          </p>
        </div>

        <button className="rounded-lg border px-3 py-2 text-sm font-semibold" onClick={() => addToCart({id: kit.id, itemType: "kit", slug: kit.linkedCourseSlug, title: kit.name, purchaseMode: "kit-only", unitPrice: kit.kitOnlyPrice})}>Add kit only</button>
        <button
          type="button"
          onClick={handleAddBundle}
          className="min-h-11 rounded-xl bg-[#B84B0B] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#C44D08] cursor-pointer"
        >
          Add Bundle to Cart
        </button>
      </div>
      : <Link className="mt-4 font-semibold underline" href="/contact">Enquire about compatible parts</Link>}
    </article>
  );
}
