"use client";
import Image from "@/components/ui/ProductImage";
import Link from "next/link";
import type { Kit } from "@/data/kits";
import { guides, type PublicCourse } from "@/data/catalogue";
import { LinkIndicator } from "@/components/ui/LinkIndicator";
import { stockLabels, componentLabel } from "@/lib/kitDisplay";
import { mayOrder } from "@/lib/products";
import { formatINR } from "@/lib/format";
import { release } from "@/data/release";

export function KitImage({ kit }: { kit: Kit }) {
  return (
    <Image
      src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/${kit.image}`}
      alt={kit.project + " project example"}
      width={800}
      height={500}
      className="aspect-[16/10] h-auto w-full rounded-xl object-cover"
    />
  );
}
export function Components({ kit }: { kit: Kit }) {
  return (
    <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-700">
      {kit.contents.map((part) => (
        <li key={part}>{componentLabel(kit, part)}</li>
      ))}
    </ul>
  );
}
export function Dependencies({ kit }: { kit: Kit }) {
  if (!kit.requiredBaseKitIds.length) return null;
  return (
    <p className="text-sm font-semibold">
      Required separately ·{" "}
      {kit.requiredBaseKitIds.map((id) => guides.find((k) => k.id === id)?.name).join(", ")}
    </p>
  );
}

export function KitBundleCard({
  kit,
  query = "",
  horizontal = false,
  wishlistAction,
}: {
  kit: Kit;
  query?: string;
  horizontal?: boolean;
  wishlistAction?: React.ReactNode;
}) {
  const href = `/kits/${kit.slug}/${query ? "?" + query : ""}`;
  const action =
    "inline-flex min-h-11 flex-1 items-center justify-center gap-1 rounded-xl px-3 text-sm font-semibold";
  return (
    <article
      className={`flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-brand-primary shadow-xs transition-shadow hover:shadow-md ${horizontal ? "md:grid md:grid-cols-2 md:items-center" : ""}`}
    >
      <Link href={href} aria-label={kit.name} className="group overflow-hidden">
        <Image
          width={800}
          height={500}
          src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/${kit.image}`}
          alt={kit.project + " project illustration"}
          className="aspect-[16/10] w-full object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.03]"
        />
      </Link>
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex justify-between text-xs font-semibold text-[#526658]">
          {[kit.category, kit.level].filter(Boolean).join(" · ")}
          {wishlistAction}
        </div>
        <h3 className="mt-2 font-heading text-lg font-bold leading-snug">
          <Link href={href} className="hover:underline">
            {kit.name}
          </Link>
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">{kit.description}</p>
        <Dependencies kit={kit} />
        <div className="mt-auto pt-5">
          <div className="flex flex-wrap justify-between gap-2 border-t border-slate-100 pt-3 text-sm">
            {release.pricing && kit.publishedPrice != null && (
              <strong>{formatINR(kit.publishedPrice)}</strong>
            )}
            <span>{stockLabels[kit.stockStatus]}</span>
          </div>
          <div className="mt-4 flex gap-2">
            <Link className={action + " bg-brand-accent text-[#182c26] hover:bg-[#ff923f]"} href={href}>
              View Kit <LinkIndicator />
            </Link>
            {release.kitOrdering && release.shipping && release.pricing && mayOrder(kit, false) && (
              <a
                href={`/cart/kit/${encodeURIComponent(kit.id)}`}
                className={action + " border border-brand-secondary"}
              >
                Add to Cart
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
export function Recommendations({ course, compact = false }: { course: PublicCourse; compact?: boolean }) {
  const options = guides.filter((k) =>
    [...course.compatibleKitIds, ...course.expansionKitIds].includes(k.id),
  );
  if (!options.length) return null;
  return (
    <aside className="mt-5 space-y-3 rounded-xl border border-brand-secondary bg-white p-4 text-sm text-brand-primary">
      <h3 className="font-bold">
        {compact
          ? "Ready to build your projects physically?"
          : course.recommendedKitIds.length
            ? "Recommended Hardware Kit"
            : "Compatible hardware"}
      </h3>
      <p>
        Use compatible components you already own. Purchasing a kit is optional. All available tutorials are
        included with enrolment, regardless of kit purchase.
      </p>
      {options.map((kit) => (
        <div key={kit.id} className="flex flex-wrap items-center gap-3">
          <div className="w-28">
            <KitImage kit={kit} />
          </div>
          <div className="min-w-0 flex-1 basis-44">
            <strong>{kit.name}</strong>
            {options.length > 1 && course.recommendedKitIds.includes(kit.id) && " · Recommended"}
            {kit.requiredBaseKitIds.map((id) => (
              <p key={id}>Requires {guides.find((k) => k.id === id)?.name} separately.</p>
            ))}
            {kit.stockStatus === "unavailable" && <p>Out of stock</p>}
            <p>{kit.description}</p>
            {release.pricing && kit.publishedPrice != null && <p>{formatINR(kit.publishedPrice)}</p>}
            <Link className="inline-block py-2 font-semibold underline" href={`/kits/${kit.slug}`}>
              View Kit Details
            </Link>
          </div>
          <details className="w-full">
            <summary className="cursor-pointer font-semibold">View Complete Component List</summary>
            <Components kit={kit} />
          </details>
        </div>
      ))}
    </aside>
  );
}
