"use client";
import { useSearchParams } from "next/navigation";
import { guides, kitCategories } from "@/data/catalogue";
import { KitBundleCard } from "./KitBundleCard";
import Link from "next/link";

export function GuideList({ filter }: { filter?: string | null }) {
  const matches = guides.filter((k) => kitCategories[k.id] === filter);
  return (
    <>
      {matches.length > 0 && (
        <Link className="mt-5 inline-block underline" href="/kits">
          All kits
        </Link>
      )}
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
