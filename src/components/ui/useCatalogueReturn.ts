"use client";
import { useEffect, useState, type MouseEvent } from "react";

// Keep the catalogue URL as the filter source of truth. Save only layout state per tab.
export function useCatalogueReturn(section: "kits" | "courses", query: string) {
  const [open, setOpen] = useState(false);
  const params = new URLSearchParams(query);
  params.sort();
  const filters = params.toString();
  const key = "return:" + section;
  useEffect(() => {
    let saved;
    try {
      saved = JSON.parse(sessionStorage.getItem(key) ?? "null");
    } catch {
      return;
    }
    if (!saved || saved.filters !== filters || !Number.isFinite(saved.y)) return;
    setOpen(saved.open === true);
    const frame = requestAnimationFrame(() => {
      window.scrollTo({ top: saved.y, behavior: "instant" });
      try {
        sessionStorage.removeItem(key);
      } catch {}
    });
    return () => cancelAnimationFrame(frame);
  }, [key, filters]);
  function remember(event: MouseEvent) {
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    const link = (event.target as Element).closest("a");
    if (!link?.pathname.includes("/" + section + "/")) return;
    try {
      sessionStorage.setItem(key, JSON.stringify({ filters, open, y: window.scrollY }));
    } catch {
      /* Browser history still preserves the URL. */
    }
  }
  return { open, setOpen, remember };
}
