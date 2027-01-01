"use client";
import Link from "next/link";

import Image from "@/components/ui/ProductImage";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { siteConfig } from "@/data/site";
import type { Kit } from "@/data/kits";
import { matchingCourses } from "@/data/catalogue";
import { release } from "@/data/release";
import { checkoutPreview } from "@/lib/checkout-preview";
import { offers, kitLine } from "@/lib/preview-cart";
import { useApp } from "@/context/AppContext";
import { bundleQuote, mayOrder } from "@/lib/products";
import { formatINR } from "@/lib/format";
import { stockLabels, validPin } from "@/lib/kitDisplay";

const secondary =
  "inline-flex min-h-11 items-center justify-center rounded-xl border border-brand-secondary px-4 text-sm font-semibold hover:bg-brand-primary-light";
const primary =
  "inline-flex min-h-11 items-center justify-center rounded-xl bg-brand-accent px-4 text-sm font-semibold text-[#182c26] hover:bg-[#ff923f]";
const field = "min-h-11 rounded-xl border border-brand-secondary bg-white px-3 text-sm";

export function KitTrail({ name }: { name: string }) {
  const params = useSearchParams();
  const query = new URLSearchParams();
  for (const key of ["q", "category", "type", "difficulty", "technology", "course", "availability", "max", "sort"]) {
    const value = params.get(key);
    if (value) query.set(key, value);
  }
  return (
    <Breadcrumb
      items={[{ label: "Kits", href: "/kits/" + (query.size ? "?" + query : "") }, { label: name }]}
    />
  );
}

export function Gallery({ kit }: { kit: Kit }) {
  const [index, setIndex] = useState(0);
  const images = [
    { image: kit.image, caption: kit.project + " · Project illustration" },
    ...(kit.gallery ?? []),
  ];
  const src = (file: string) => `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/${file}`;
  return (
    <figure className="min-w-0">
      <Image
        src={src(images[index].image)}
        width={800}
        height={500}
        priority
        alt={images[index].caption}
        className="aspect-[16/10] w-full rounded-2xl bg-brand-primary-light object-contain"
      />
      <figcaption className="mt-2 text-xs text-slate-600" aria-live="polite">
        {images[index].caption}
      </figcaption>
      {images.length > 1 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {images.map((photo, i) => (
            <button
              key={photo.image}
              className="cursor-pointer overflow-hidden rounded-lg border-2 border-transparent aria-pressed:border-brand-green"
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
            >
              <Image
                src={src(photo.image)}
                alt={photo.caption}
                width={80}
                height={50}
                className="h-14 w-20 object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </figure>
  );
}

function DeliveryCheck({ id }: { id: string }) {
  const [pin, setPin] = useState("");
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  async function check() {
    if (!validPin(pin)) return setStatus("Enter a valid six-digit Indian PIN code.");
    setBusy(true);
    try {
      const response = await fetch(`/api/delivery/${encodeURIComponent(id)}?pin=${pin}`, {
        cache: "no-store",
        signal: AbortSignal.timeout(10000),
      });
      if (!response.ok) throw Error();
      const data = await response.json();
      if (typeof data.serviceable !== "boolean") throw Error();
      setStatus(
        data.serviceable
          ? "Delivery available for this PIN code."
          : "Delivery unavailable for this PIN code.",
      );
    } catch {
      setStatus("We couldn’t confirm delivery. Please contact us.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        void check();
      }}
    >
      <label className="block text-sm font-semibold" htmlFor="pin">
        Delivery PIN code
      </label>
      <div className="mt-2 flex flex-wrap gap-2">
        <input
          id="pin"
          disabled={busy}
          value={pin}
          onChange={(e) => {
            setPin(e.target.value);
            setStatus("");
          }}
          inputMode="numeric"
          maxLength={6}
          className={field + " w-36"}
        />
        <button disabled={busy} className={secondary}>
          {busy ? "Checking…" : "Check delivery"}
        </button>
      </div>
      <p role="status" className="mt-1 text-sm">
        {status}
      </p>
    </form>
  );
}

const ready = release.pricing && release.kitOrdering && release.shipping;
export function PurchasePanel({ kit }: { kit: Kit }) {
  const [quantity, setQuantity] = useState("1");
  const [gift, setGift] = useState("");
  const { cart, cartReady, addToCart } = useApp();
  const sample = checkoutPreview && kitLine(kit);
  const quote = (message: string) =>
    siteConfig.contact.whatsappUrl +
    "?text=" +
    encodeURIComponent(`Hello STEMBotica, ${message} ${kit.name}.`);
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        {release.pricing && kit.publishedPrice != null && (
          <strong className="text-2xl">{formatINR(kit.publishedPrice)}</strong>
        )}
        <span className="text-sm font-semibold">{stockLabels[kit.stockStatus]}</span>
      </div>
      {ready && mayOrder(kit, false) && (
        <>
          <DeliveryCheck id={kit.id} />
          <form className="flex flex-wrap items-end gap-2" action={`/cart/kit/${encodeURIComponent(kit.id)}`}>
            <label className="grid gap-1 text-sm">
              Quantity
              <input
                name="quantity"
                required
                type="number"
                min="1"
                step="1"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                className={field + " w-24"}
              />
            </label>
            {!!kit.giftOptions?.length && (
              <label className="grid gap-1 text-sm">
                Gifting
                <select name="gift" value={gift} onChange={(e) => setGift(e.target.value)} className={field}>
                  <option value="">No gift option</option>
                  {kit.giftOptions.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              </label>
            )}
            <button className={secondary}>Add to Cart</button>
            <button className={primary} formAction={`/checkout/kit/${encodeURIComponent(kit.id)}`}>
              Buy Now
            </button>
          </form>
        </>
      )}
      {sample && (
        <div className="space-y-2 rounded-xl border border-brand-secondary bg-brand-primary-light/45 p-3">
          <p className="text-sm font-semibold">Sample STEM kit price · {formatINR(sample.unitPrice)}</p>
          <p className="text-sm text-slate-600">Physical kit only. Shop for equipment before or after enrolment.</p>
          <div className="flex flex-wrap gap-2">
            <button className={primary} onClick={() => addToCart(sample)}
              disabled={!cartReady || cart.some((line) => line.id === kit.id)}>Add kit to cart</button>
            {cart.some((line) => line.id === kit.id) && <Link className={secondary} href="/cart/">View cart</Link>}
          </div>
        </div>
      )}
      {kit.stockStatus !== "discontinued" && (
        <div className="flex flex-wrap gap-2">
          <a
            href={quote("please confirm availability and contents for")}
            className={ready && mayOrder(kit, false) ? secondary : primary}
          >
            Enquire about this kit
          </a>
          <a href={quote("please send a quote for a bulk order of")} className={secondary}>
            Request a Quote
          </a>
        </div>
      )}
    </div>
  );
}

export function BundlePicker({ kit, courseId }: { kit: Kit; courseId?: string }) {
  const [choice, setChoice] = useState("");
  if (!ready || !release.authentication || !release.paidEnrolment || !mayOrder(kit, true)) return null;
  const choices = matchingCourses(kit.id).filter(
    (c) => (!courseId || c.id === courseId) && c.publishedPrice != null,
  );
  if (!choices.length) return null;
  const course = choices.find((c) => c.id === choice);
  const quote = course && bundleQuote(course, kit, offers);
  return (
    <section className="mt-4 space-y-3 rounded-xl bg-brand-primary-light p-4 text-sm">
      <h3 className="font-bold">Optional course + kit bundle</h3>
      <label className="grid gap-1">
        Pair {kit.name} with
        <select
          value={choice}
          className={field + " w-full min-w-0"}
          onChange={(e) => setChoice(e.target.value)}
        >
          <option value="">No bundle</option>
          {choices.map((c) => (
            <option key={c.id} value={c.id}>
              {c.title}
            </option>
          ))}
        </select>
      </label>
      {course && quote && (
        <>
          <p>Course · {formatINR(course.publishedPrice!)}</p>
          <p>Kit · {formatINR(kit.publishedPrice!)}</p>
          {quote.savings > 0 && <p>Bundle discount · −{formatINR(quote.savings)}</p>}
          <p className="font-semibold">Subtotal · {formatINR(quote.subtotal)}</p>
          <p>Digital access is independent of kit delivery.</p>
          <a
            className={primary}
            href={`/cart/bundle/${encodeURIComponent(course.id)}/${encodeURIComponent(kit.id)}`}
          >
            Add both to cart
          </a>
        </>
      )}
    </section>
  );
}
