"use client";

import dynamic from "next/dynamic";
import { PreviewAccess } from "./PreviewAccess";

const Preview =
  process.env.NEXT_PUBLIC_STUDENT_PREVIEW === "true"
    ? dynamic(() => import("./CheckoutPreview"), { ssr: false })
    : null;

export function CheckoutClient() {
  return <PreviewAccess>{Preview && <Preview />}</PreviewAccess>;
}
