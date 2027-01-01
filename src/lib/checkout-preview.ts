import type { CartItem, Discount } from "./products";
import type { Coupon, Delivery, QuoteLine } from "./checkout-rules";

export const checkoutPreview =
  process.env.NEXT_PUBLIC_STUDENT_PREVIEW === "true";

export type PurchaseScenario =
  | "standard"
  | "active"
  | "expired"
  | "stock"
  | "price";
export const scenarios: readonly (readonly [PurchaseScenario, string])[] =
  process.env.NEXT_PUBLIC_STUDENT_PREVIEW === "true"
    ? [
        ["standard", "Standard purchase"],
        ["active", "Existing Arduino course access"],
        ["expired", "Expired Arduino course access"],
        ["stock", "Arduino kit is out of stock"],
        ["price", "Arduino kit price changed"],
      ]
    : [];

export const previewCoupons: Coupon[] =
  process.env.NEXT_PUBLIC_STUDENT_PREVIEW === "true"
    ? [
        { code: "STEM10", type: "percent", amount: 10, approved: true },
        {
          code: "KIT100",
          type: "fixed",
          amount: 10000,
          approved: true,
          scope: "kit",
        },
        { code: "PENDING10", type: "percent", amount: 10, approved: false },
        {
          code: "EXPIRED10",
          type: "percent",
          amount: 10,
          approved: true,
          through: "2020-01-01",
        },
      ]
    : [];

export const previewBundles: Discount[] =
  process.env.NEXT_PUBLIC_STUDENT_PREVIEW === "true"
    ? [
        {
          courseId: "course-arduino-ldr",
          kitId: "kit-arduino-starter",
          amount: 150,
        },
      ]
    : [];
export const previewDelivery =
  process.env.NEXT_PUBLIC_STUDENT_PREVIEW === "true"
    ? ({
        standard: { label: "Standard delivery", paise: 7900 },
        express: { label: "Express delivery", paise: 14900 },
      } satisfies Record<string, Delivery>)
    : {};
export const previewTax =
  process.env.NEXT_PUBLIC_STUDENT_PREVIEW === "true" ? 18 : 0;

const arduino = "arduino-basics-smart-street-light";
export function previewAccess(
  slug: string,
  scenario: PurchaseScenario,
  legacy: ReadonlySet<string>,
) {
  if (slug === arduino && scenario === "expired") return "expired";
  if ((slug === arduino && scenario === "active") || legacy.has(slug))
    return "active";
  return undefined;
}

export function previewQuoteLine(
  item: CartItem,
  canonical: number | undefined,
  scenario: PurchaseScenario,
  legacy: ReadonlySet<string>,
): QuoteLine {
  const kit = item.itemType === "kit";
  const target = item.id === "kit-arduino-starter";
  const stock = !kit ? 1 : target && scenario === "stock" ? 0 : target ? 3 : 5;
  const access =
    item.itemType === "course" && previewAccess(item.slug, scenario, legacy);
  const blocked =
    item.purchaseMode === "school-package"
      ? "School purchases use the school assistance process."
      : canonical == null
        ? "This item is unavailable."
        : access === "active"
          ? "Already enrolled. Remove this course to continue."
          : access === "expired"
            ? "Access has expired. Use renewal assistance for this course."
            : !stock
              ? "Out of stock. Remove this kit to continue."
              : item.quantity > stock
                ? "Only " +
                  stock +
                  " units are available. Update the quantity to continue."
                : undefined;
  return {
    item,
    stock,
    blocked,
    unitPrice:
      ((canonical ?? item.unitPrice) +
        (target && scenario === "price" ? 100 : 0)) *
      100,
  };
}

export const previewLearner =
  process.env.NEXT_PUBLIC_STUDENT_PREVIEW === "true"
    ? { name: "Sample Learner", email: "sample.learner@example.invalid" }
    : undefined;
