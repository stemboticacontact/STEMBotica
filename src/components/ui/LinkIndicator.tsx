"use client";

import { useLinkStatus } from "next/link";
import { ArrowRight, LoaderCircle } from "lucide-react";

// Keep static pages intact and show progress only while this link is navigating.
export function LinkIndicator() {
  const { pending } = useLinkStatus();
  if (!pending) return <ArrowRight size={16} aria-hidden />;
  return (
    <span role="status">
      <LoaderCircle size={16} className="motion-safe:animate-spin" aria-hidden />
      <span className="sr-only">Loading…</span>
    </span>
  );
}
