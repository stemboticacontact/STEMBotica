"use client";

import dynamic from "next/dynamic";
import { PreviewAccess } from "./PreviewAccess";

const Preview =
  process.env.NEXT_PUBLIC_STUDENT_PREVIEW === "true"
    ? dynamic(() => import("./CartPreview"), { ssr: false })
    : null;

export function CartClient() {
  return <PreviewAccess>{Preview && <Preview />}</PreviewAccess>;
}
