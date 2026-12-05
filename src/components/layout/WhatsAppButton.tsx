"use client";

import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/data/site";
import { useApp } from "@/context/AppContext";

/**
 * Floating WhatsApp Chat Button on all pages.
 * Uses placeholder number in src/data/site.ts ([WhatsApp number]).
 * Shifts upward on mobile course detail pages so it never overlaps the sticky purchase bar.
 */
export function WhatsAppButton() {
  const pathname = usePathname();
  const { t } = useApp();
  const isCourseDetail = pathname.startsWith("/courses/") && pathname !== "/courses/";

  const whatsappUrl = `https://wa.me/${siteConfig.contact.whatsappNumberPlaceholder}?text=${encodeURIComponent(
    "Hello STEMBotica team, I have a question about a course/kit on learn.stembotica.co.in."
  )}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${t.whatsapp.ariaLabel} (${siteConfig.contact.whatsappDisplayPlaceholder})`}
      title={`${t.whatsapp.tooltip} — ${siteConfig.contact.whatsappDisplayPlaceholder}`}
      className={`fixed right-4 z-40 inline-flex items-center gap-2 rounded-full bg-[#167F2E] px-4 py-3 text-sm font-semibold text-white shadow-lg transition-transform duration-150 hover:scale-105 hover:bg-[#126624] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#167F2E] sm:right-6 lg:bottom-6 ${
        isCourseDetail ? "bottom-20" : "bottom-5 sm:bottom-6"
      }`}
    >
      <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline">{t.whatsapp.tooltip}</span>
    </a>
  );
}
