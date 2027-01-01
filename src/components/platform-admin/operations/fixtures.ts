import { kitsData } from "@/data/kits";
import { catalogue } from "@/data/catalogue";
import { siteConfig } from "@/data/site";
import type { Order, Product, Settings } from "./model";

export const images = [
  ...new Set(
    kitsData.flatMap((kit) => [
      kit.image,
      ...(kit.gallery ?? []).map((item) => item.image),
    ]),
  ),
];
export const initialSettings: Settings = {
  brand: siteConfig.brandName,
  email: siteConfig.contact.email,
  address: siteConfig.location.addressPlaceholder,
  supportHours: siteConfig.contact.supportHours,
  certificatePrefix: "SB-DEMO",
  certificateTitle: "Certificate of Completion",
  certificateEnabled: true,
  courseSales: false,
  kitSales: false,
  checkout: "Disabled",
  paymentReview: false,
  shippingReview: false,
};

export function operationsFixtures(today: string, empty: boolean) {
  const past = (days: number) =>
    new Date(Date.parse(today) - days * 86400000).toISOString().slice(0, 10);
  const products: Product[] = empty
    ? []
    : kitsData.map((kit, i) => ({
        sku: "KIT-DEMO-00" + (i + 1),
        name: kit.name,
        kind: i === 1 ? "Standalone kit" : "Course-compatible kit",
        images: [kit.image],
        description: kit.description,
        components: kit.contents.map((name) => ({
          name,
          quantity: kit.quantities?.[name] ?? 1,
        })),
        price: [125000, 79000, 148000, 159000][i] ?? 100000,
        stock: [3, 15, 0, 8][i] ?? 0,
        threshold: 4,
        state: "Active",
        courses: catalogue
          .filter((course) => course.compatibleKitIds.includes(kit.id))
          .map((course) => course.id),
        kitSkus: [],
        updated: past(i + 3),
        history: [],
      }));
  if (!empty)
    products.push({
      sku: "BUNDLE-DEMO-01",
      name: "Sample Street Light Course + Kit",
      kind: "Course-and-kit bundle",
      images: [kitsData[0].image],
      description: "One preview course enrolment and one demonstration kit.",
      components: [],
      price: 182000,
      stock: 5,
      threshold: 2,
      state: "Active",
      courses: ["course-arduino-ldr"],
      kitSkus: [products[0].sku],
      updated: past(1),
      history: [],
    });
  const item = (name: string, units: number, price: number) => ({
    name,
    units,
    price,
  });
  const address = "Sample studio, Fictional City 000000";
  const specs = [
    {
      kind: "Course",
      payment: "Successful",
      lines: [item("Smart Street Light with Arduino", 1, 69000)],
      courseAccess: "Active",
    },
    {
      kind: "Kit",
      payment: "Successful",
      lines: [item("Sample Arduino kit", 1, 125000)],
      shipping: {
        state: "Awaiting dispatch",
        address,
        carrier: "",
        tracking: "",
      },
    },
    {
      kind: "Bundle",
      payment: "Successful",
      lines: [
        item("Sample course access", 1, 69000),
        item("Sample robotics kit", 1, 125000),
      ],
      discount: 12000,
      courseAccess: "Active",
      shipping: {
        state: "Dispatched",
        address,
        carrier: "Sample carrier",
        tracking: "TRACK-SAMPLE-03",
      },
    },
    {
      kind: "Institutional",
      payment: "Pending",
      lines: [item("Sample school package", 12, 45000)],
      courseAccess: "Awaiting payment",
    },
    {
      kind: "Kit",
      payment: "Failed",
      lines: [item("Sample circuit kit", 1, 79000)],
      shipping: {
        state: "Awaiting dispatch",
        address,
        carrier: "",
        tracking: "",
      },
    },
    {
      kind: "Course",
      payment: "Refunded",
      lines: [item("Sample course", 1, 50000)],
      courseAccess: "Under review",
    },
    {
      kind: "Kit",
      payment: "Successful",
      lines: [item("Sample sensor kit", 1, 148000)],
      shipping: {
        state: "Delivered",
        address,
        carrier: "Sample carrier",
        tracking: "TRACK-SAMPLE-07",
      },
    },
  ] as const;
  const orders: Order[] = empty
    ? []
    : specs.map((entry, index) => {
        const date = past(index * 5 + 1);
        const discount = "discount" in entry ? entry.discount : 0;
        const total =
          entry.lines.reduce((sum, line) => sum + line.units * line.price, 0) -
          discount;
        return {
          id: "ORDER-DEMO-00" + (index + 1),
          date,
          kind: entry.kind,
          customer:
            entry.kind === "Institutional"
              ? "Sample School Office"
              : "Sample Customer " + (index + 1),
          email: "sample-" + (index + 1) + "@example.invalid",
          lines: [...entry.lines],
          discount,
          courseAccess:
            "courseAccess" in entry ? entry.courseAccess : undefined,
          shipping: "shipping" in entry ? { ...entry.shipping } : undefined,
          payment: {
            state: entry.payment,
            reference: "PAY-DEMO-00" + (index + 1),
            captured:
              entry.payment === "Successful" || entry.payment === "Refunded"
                ? total
                : 0,
            refunded: entry.payment === "Refunded" ? total : 0,
            reconciled: false,
          },
          refunds: [],
          history: [
            { at: date, label: "Fictional order imported into preview" },
          ],
        };
      });
  return { products, orders };
}
