import { catalogue, guides } from "@/data/catalogue";
import { samplePrices } from "@/data/previewPrices";
import { checkoutPreview, previewBundles } from "./checkout-preview";
import type { Kit } from "@/data/kits";
import {
  availableLines,
  insert,
  mayOrder,
  type CartItem,
  type Discount,
} from "./products";

export const offers: Discount[] = previewBundles;
export function courseLine(
  slug: string,
): Omit<CartItem, "quantity"> | undefined {
  const c = catalogue.find((c) => c.slug === slug);
  if (c && samplePrices[c.id] != null)
    return {
      id: c.id,
      slug,
      title: c.title,
      itemType: "course",
      purchaseMode: "course-only",
      unitPrice: samplePrices[c.id],
    };
}
export function kitLine(
  k: Kit,
  withCourse = false,
): Omit<CartItem, "quantity"> | undefined {
  if (
    checkoutPreview &&
    mayOrder(k, withCourse, true) &&
    k.kitOnlyPrice != null
  )
    return {
      id: k.id,
      slug: k.slug,
      title: k.name,
      itemType: "kit",
      purchaseMode: "kit-only",
      unitPrice: k.kitOnlyPrice,
    };
}
// Rebuild the browser-local cart from current sample prices, never by subtracting bundle prices.
export function restoreCart(
  lines: (Partial<Omit<CartItem, "purchaseMode">> & {
    purchaseMode?: string;
  })[],
  keepQuote = false,
) {
  if (!checkoutPreview) return [];
  let result: CartItem[] = [];
  for (const line of lines) {
    if (!line?.slug) continue;
    const c = catalogue.find((c) => c.slug === line.slug);
    const q =
      Number.isSafeInteger(line.quantity) && line.quantity! > 0
        ? Math.min(line.quantity!, 99)
        : 1;
    const previous = line.unitPrice;
    const price = (current: number) =>
      keepQuote &&
      previous != null &&
      Number.isSafeInteger(previous) &&
      previous >= 0 &&
      previous <= 10000000
        ? previous
        : current;
    if (
      line.purchaseMode === "school-package" &&
      c &&
      line.seats &&
      Number.isSafeInteger(line.seats) &&
      line.seats > 0
    ) {
      const course = courseLine(c.slug);
      if (!course) continue;
      result = insert(
        result,
        {
          ...course,
          id: `school-${c.slug}-${line.seats}`,
          title: `${c.title} · ${line.seats} school seats`,
          purchaseMode: "school-package",
          seats: line.seats,
          unitPrice: course.unitPrice * line.seats,
        },
        q,
      );
    }
    if (
      c &&
      (line.purchaseMode === "course-only" ||
        line.purchaseMode === "course-kit")
    ) {
      const course = courseLine(c.slug);
      if (course)
        result = insert(result, {
          ...course,
          unitPrice:
            line.purchaseMode === "course-only"
              ? price(course.unitPrice)
              : course.unitPrice,
        });
    }
    if (
      line.purchaseMode === "kit-only" ||
      line.purchaseMode === "course-kit"
    ) {
      const kit = guides.find(
        (k) =>
          k.id ===
          (line.purchaseMode === "course-kit"
            ? c?.recommendedKitIds[0]
            : line.id),
      );
      const k = kit && (kitLine(kit) || kitLine(kit, true));
      if (k)
        result = insert(
          result,
          {
            ...k,
            unitPrice:
              line.purchaseMode === "kit-only"
                ? price(k.unitPrice)
                : k.unitPrice,
          },
          q,
        );
    }
  }
  return filterCart(result);
}

export const filterCart = (cart: CartItem[]) =>
  availableLines(cart, catalogue, guides, true);
