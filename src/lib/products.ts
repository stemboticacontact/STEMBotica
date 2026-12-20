export type Hardware = "none" | "optional" | "required";
export const hardwareLabels = {
  none: "No Hardware Needed",
  optional: "Hardware Optional",
  required: "Hardware Required",
};
type Status = "published" | "archived" | "draft" | "under review";
export type PhysicalProduct = {
  id: string;
  slug: string;
  name: string;
  publicationStatus: Status;
  publishedPrice?: number;
  requiredBaseKitIds: string[];
  relatedKitIds: string[];
  purchaseIndependently: boolean;
  purchaseWithCourse: boolean;
  stockStatus: "available" | "unavailable" | "unknown" | "coming-soon" | "customised" | "discontinued";
  productType?: string;
  shippingAvailability: boolean;
};
export type CourseLinks = {
  id: string;
  publicationStatus: Status;
  compatibleKitIds: string[];
  recommendedKitIds: string[];
  expansionKitIds: string[];
  publishedPrice?: number;
  hardware: Hardware;
};
export function validateCatalogue(courses: CourseLinks[], kits: PhysicalProduct[]) {
  const ids = new Set<string>();
  const visited = new Set<string>();
  function checkBases(kit: PhysicalProduct, path: string[]) {
    if (path.includes(kit.id)) throw Error("Circular equipment requirement: " + kit.id);
    if (visited.has(kit.id)) return;
    for (const id of kit.requiredBaseKitIds) {
      const base = kits.find((k) => k.id === id);
      if (!base) throw Error("Unknown base kit: " + id);
      checkBases(base, [...path, kit.id]);
    }
    visited.add(kit.id);
  }
  for (const kit of kits) checkBases(kit, []);
  for (const item of [...courses, ...kits]) {
    if (!item.id || ids.has(item.id)) throw Error("Missing or duplicate product ID: " + item.id);
    ids.add(item.id);
    if (
      item.publishedPrice != null &&
      (!Number.isSafeInteger(item.publishedPrice) || item.publishedPrice < 0)
    )
      throw Error("Invalid price: " + item.id);
  }
  for (const item of [...courses, ...kits]) {
    const refs =
      "compatibleKitIds" in item
        ? [...item.compatibleKitIds, ...item.expansionKitIds]
        : [...item.requiredBaseKitIds, ...item.relatedKitIds];
    if (new Set(refs).size !== refs.length || refs.includes(item.id))
      throw Error("Duplicate or circular mapping: " + item.id);
    for (const ref of refs) {
      const kit = kits.find((k) => k.id === ref);
      if (!kit || (item.publicationStatus === "published" && kit.publicationStatus !== "published"))
        throw Error("Invalid kit reference: " + ref);
    }
    if ("recommendedKitIds" in item) {
      if (
        new Set(item.recommendedKitIds).size !== item.recommendedKitIds.length ||
        item.recommendedKitIds.some((id) => !item.compatibleKitIds.includes(id))
      )
        throw Error("Invalid recommendation: " + item.id);
    } else if (
      item.publicationStatus === "published" &&
      item.purchaseWithCourse &&
      !item.purchaseIndependently &&
      !courses.some(
        (c) =>
          [...c.compatibleKitIds, ...c.expansionKitIds].includes(item.id) &&
          c.publicationStatus === "published",
      )
    )
      throw Error("Missing course for add-on: " + item.id);
  }
}
export function mayOrder(kit: PhysicalProduct, withCourse: boolean, preview = false) {
  return (
    kit.publicationStatus === "published" &&
    (withCourse ? kit.purchaseWithCourse : kit.purchaseIndependently) &&
    kit.productType !== "Components & Accessories" &&
    (kit.stockStatus === "available" || (preview && kit.stockStatus === "unknown")) &&
    (preview || (kit.stockStatus === "available" && kit.shippingAvailability && kit.publishedPrice != null))
  );
}
export type CartItem = {
  id: string;
  itemType: "course" | "kit";
  slug: string;
  title: string;
  purchaseMode: "course-only" | "kit-only" | "school-package";
  seats?: number;
  unitPrice: number;
  quantity: number;
};
export function insert(items: CartItem[], line: Omit<CartItem, "quantity">, quantity = 1) {
  if (items.some((i) => i.id === line.id)) return items;
  if (
    !Number.isSafeInteger(line.unitPrice) ||
    line.unitPrice < 0 ||
    !Number.isSafeInteger(quantity) ||
    quantity < 1
  )
    return items;
  return [...items, { ...line, quantity: line.purchaseMode === "course-only" ? 1 : quantity }];
}
export type Discount = { courseId: string; kitId: string; amount: number };
export function totals(items: CartItem[], offers: Discount[] = []) {
  const subtotal = items.reduce((n, item) => n + item.unitPrice * item.quantity, 0);
  const used = new Set<string>();
  let savings = 0;
  for (const offer of offers) {
    const kit = items.find((i) => i.itemType === "kit" && i.id === offer.kitId);
    if (
      kit &&
      !used.has(kit.id) &&
      items.some((i) => i.purchaseMode === "course-only" && i.id === offer.courseId) &&
      Number.isSafeInteger(offer.amount) &&
      offer.amount > 0 &&
      offer.amount <= kit.unitPrice
    ) {
      savings += offer.amount;
      used.add(kit.id);
    }
  }
  return { subtotal: subtotal - savings, savings, shipping: items.some((i) => i.itemType === "kit") };
}
// Bundles are quoted only after an explicit pairing. No cart mutation or entitlement.
export function bundleQuote(course: CourseLinks, kit: PhysicalProduct, offers: Discount[] = []) {
  if (
    course.publicationStatus !== "published" ||
    course.publishedPrice == null ||
    kit.publishedPrice == null ||
    !mayOrder(kit, true) ||
    ![...course.compatibleKitIds, ...course.expansionKitIds].includes(kit.id)
  )
    return null;
  const lines: CartItem[] = [
    {
      id: course.id,
      itemType: "course",
      purchaseMode: "course-only",
      slug: "",
      title: "",
      quantity: 1,
      unitPrice: course.publishedPrice,
    },
    {
      id: kit.id,
      itemType: "kit",
      purchaseMode: "kit-only",
      slug: kit.slug,
      title: kit.name,
      quantity: 1,
      unitPrice: kit.publishedPrice,
    },
  ];
  return totals(lines, offers);
}
export function enrolledSlugs(items: CartItem[]) {
  return new Set(items.filter((i) => i.purchaseMode === "course-only").map((i) => i.slug));
}

export function availableLines(
  lines: CartItem[],
  courses: CourseLinks[],
  kits: PhysicalProduct[],
  preview = false,
) {
  const included = courses.filter(
    (c) =>
      c.publicationStatus === "published" &&
      lines.some((l) => l.id === c.id && l.purchaseMode === "course-only"),
  );
  return lines.filter((line) => {
    if (line.itemType === "course")
      return line.purchaseMode === "school-package" || included.some((c) => c.id === line.id);
    const kit = kits.find((k) => k.id === line.id);
    if (!kit) return false;
    const paired = included.some(
      (c) => c.compatibleKitIds.includes(kit.id) || c.expansionKitIds.includes(kit.id),
    );
    return mayOrder(kit, false, preview) || (paired && mayOrder(kit, true, preview));
  });
}
