"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { measure } from "@/lib/measure";

// No analytics provider or collection enabled. Forward only known interaction types.
export function AnalyticsPlaceholders() {
  const path = usePathname();
  useEffect(() => {
    if (path === "/") measure("home_view");
    const observer = new IntersectionObserver((entries) => {
      for (const e of entries)
        if (e.isIntersecting) {
          measure("featured_view", e.target.querySelector("a")?.pathname.split("/").filter(Boolean).pop());
          observer.unobserve(e.target);
        }
    });
    document.querySelectorAll("#featured article").forEach((card) => observer.observe(card));
    function click(e: MouseEvent) {
      const link = e.target instanceof Element && e.target.closest("a");
      if (!link) return;
      if (link.closest("#featured article")) measure("featured_click");
      if (link.closest("#learning-pathways")) measure("recommendation");
      if (link.closest("#challenge")) measure("related_course");
      if (link.hash === "#overview") measure("course_overview");
      if (/\/courses\/?$/.test(link.pathname)) measure("explore_courses");
      if (/\/kits\/?$/.test(link.pathname)) measure("kit");
      if (/\/for-schools\/?$/.test(link.pathname)) measure("school");
      if (link.hostname === "wa.me") measure("whatsapp");
    }
    document.addEventListener("click", click);
    return () => {
      document.removeEventListener("click", click);
      observer.disconnect();
    };
  }, [path]);
  return null;
}
