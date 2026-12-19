"use client";
import { useSearchParams } from "next/navigation";
import { guides, kitFilters } from "@/data/catalogue";
import { KitBundleCard } from "./KitBundleCard";
import Link from "next/link";

export function GuideList({ filter }: { filter?: string | null }) {
  const matches = guides.filter((k) => k.category === filter || k.productType === filter);
  return (
    <>
      <nav aria-label="Kit filters" className="mt-5 flex flex-wrap gap-2">
        {["All Kits", ...kitFilters].map((label) => (
          <Link
            key={label}
            className="rounded-full bg-white px-4 py-2 text-sm font-semibold aria-current:bg-brand-primary aria-current:text-white"
            aria-current={(filter || "All Kits") === label ? "page" : undefined}
            href={label === "All Kits" ? "/kits" : `/kits/?category=${encodeURIComponent(label)}`}
          >
            {label}
          </Link>
        ))}
      </nav>
      <div className="mt-7 grid gap-5 md:grid-cols-2">
        {(matches.length ? matches : guides).map((kit) => (
          <KitBundleCard key={kit.id} kit={kit} />
        ))}
      </div>
    </>
  );
}
export function Guides() {
  return <GuideList filter={useSearchParams().get("category")} />;
}
