"use client";

import dynamic from "next/dynamic";
import { PreviewAccess } from "../commerce/PreviewAccess";

const Preview =
  process.env.NEXT_PUBLIC_STUDENT_PREVIEW === "true"
    ? dynamic(() => import("./PaymentResultPreview"), { ssr: false })
    : null;
export function PaymentResultClient() {
  return <PreviewAccess>{Preview && <Preview />}</PreviewAccess>;
}
