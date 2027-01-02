import { identities } from "@/data/courseIdentity";
import type { SampleOrder, OrderLine, Shipment } from "@/lib/purchase-results";

export function sampleHistory(today: string): SampleOrder[] {
  const course: OrderLine = {
    id: "course-intro-robotics",
    title: identities["course-intro-robotics"].title,
    kind: "course",
    quantity: 1,
    unitPrice: 149900,
  };
  const kit: OrderLine = {
    id: "kit-2wd-rover",
    title: "STEMBotica 2WD Obstacle Rover Kit",
    kind: "kit",
    quantity: 1,
    unitPrice: 249900,
  };
  const fixture: [OrderLine[], Shipment?][] = [
    [[course]],
    [[kit], { stage: "Order Confirmed" }],
    [[kit], { stage: "Processing" }],
    [
      [course, kit],
      {
        stage: "Shipped",
        courier: "India Post",
        tracking: "SAMPLE-TRACK-1044",
        link: "https://www.indiapost.gov.in/",
      },
    ],
    [
      [kit],
      {
        stage: "Out for Delivery",
        courier: "Sample courier",
        tracking: "SAMPLE-TRACK-1045",
      },
    ],
    [
      [kit],
      {
        stage: "Delivered",
        courier: "Sample courier",
        tracking: "SAMPLE-TRACK-1046",
      },
    ],
  ];
  return fixture.map(([lines, shipment], index) => {
    const subtotal = lines.reduce((sum, item) => sum + item.unitPrice, 0);
    const shipping = shipment ? 7900 : 0;
    const tax = Math.round((subtotal + shipping) * 0.18);
    return {
      reference: "SB-PREVIEW-" + (1041 + index),
      date: new Date(Date.parse(today) - (index + 1) * 2 * 86400000)
        .toISOString()
        .slice(0, 10),
      payment: "Successful",
      lines,
      shipment,
      subtotal,
      shipping,
      tax,
      discount: 0,
      total: subtotal + shipping + tax,
    };
  });
}
