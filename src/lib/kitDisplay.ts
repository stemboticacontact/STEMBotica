import type { Kit } from "@/data/kits";
export const stockLabels = {
  available: "In stock",
  unavailable: "Out of stock",
  unknown: "Check availability",
  "coming-soon": "Coming soon",
  customised: "Customised",
  discontinued: "Discontinued",
};
export const categories = (k: Kit) => [k.category, ...(k.additionalCategories ?? [])];
export function componentLabel(k: Kit, part: string) {
  const qty = k.quantities?.[part];
  return qty == null ? part : `${part} × ${qty}`;
}
export const validPin = (value: string) => /^[1-9][0-9]{5}$/.test(value);
