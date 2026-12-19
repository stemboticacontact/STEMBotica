"use client";
import Image from "next/image";
import Link from "next/link";
import type { Kit } from "@/data/kits";
import { matchingCourses, guides, type PublicCourse } from "@/data/catalogue";
import { useSandbox } from "@/lib/useSandbox";
import { useApp } from "@/context/AppContext";
import { formatINR } from "@/lib/format";
import { kitLine } from "@/lib/preview-cart";
import { release } from "@/data/release";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/data/site";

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
export function KitAction({ kit }: { kit: Kit }) {
  const { testing } = useSandbox();
  const { addToCart, cart } = useApp();
  const line = kitLine(kit);
  return (
    <div className="mt-4 flex flex-wrap items-center gap-3 text-sm">
      {release.pricing && kit.publishedPrice != null && <strong>{formatINR(kit.publishedPrice)}</strong>}
      {kit.stockStatus === "unavailable" && <span>Out of stock</span>}
      {testing && line && (
        <>
          <span>Sample price · {formatINR(line.unitPrice)}</span>
          {cart.some((i) => i.id === kit.id) ? (
            <Button href="/cart">View Cart</Button>
          ) : (
            <Button onClick={() => addToCart(line)}>Add kit only</Button>
          )}
        </>
      )}
      <Button
        external
        variant="outline"
        href={
          siteConfig.contact.whatsappUrl +
          "?text=" +
          encodeURIComponent(`Hello STEMBotica, I would like to know more about ${kit.name}.`)
        }
      >
        Enquire about this kit
      </Button>
    </div>
  );
}
export function Components({ kit }: { kit: Kit }) {
  return (
    <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-700">
      {kit.contents.map((part) => (
        <li key={part}>{part}</li>
      ))}
    </ul>
  );
}
export function KitBundleCard({ kit }: { kit: Kit }) {
  const links = matchingCourses(kit.id);
  const base = guides.filter((k) => kit.requiredBaseKitIds.includes(k.id));
  return (
    <article
      id={kit.id}
      className="flex min-w-0 flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition-shadow hover:shadow-md"
    >
      <Link href={`/kits/${kit.slug}`}>
        <KitImage kit={kit} />
        <p className="mt-4 text-xs font-semibold text-brand-green">
          {kit.category} · {kit.productType}
        </p>
        <h2 className="mt-2 text-lg font-bold text-brand-primary">{kit.name}</h2>
      </Link>
      <p className="my-3 text-sm">{kit.description}</p>
      <details className="mb-3 rounded-xl bg-slate-50 p-3">
        <summary className="cursor-pointer text-sm font-semibold">View Complete Component List</summary>
        <Components kit={kit} />
      </details>
      {base.length > 0 && <p>Requires {base.map((k) => k.name).join(", ")}. Sold separately.</p>}
      {links.length > 0 && (
        <div className="mb-4 text-sm">
          <strong>Compatible Courses</strong>
          {links.map((c) => (
            <Link key={c.id} className="block py-1 text-brand-green underline" href={`/courses/${c.slug}`}>
              {c.title}
            </Link>
          ))}
        </div>
      )}
      <Link
        className="mt-auto py-2 text-sm font-semibold text-brand-green underline"
        href={`/kits/${kit.slug}`}
      >
        View Kit Details →
      </Link>
      <KitAction kit={kit} />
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
