"use client";
import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { siteConfig } from "@/data/site";

export function WhatsAppButton() {
  const pathname = usePathname();
  const { t } = useApp();
  const detail = pathname.startsWith("/courses/") && pathname !== "/courses/";

  return (
    <a
      href={siteConfig.contact.whatsappUrl}
      aria-label={t.whatsapp.ariaLabel}
      className={`fixed right-4 z-40 flex items-center gap-2 rounded-full bg-[#183D35] px-4 py-3 text-sm font-semibold text-white shadow-lg hover:bg-[#102D27] ${detail ? "bottom-24" : "bottom-5"} lg:bottom-6`}
    >
      <MessageCircle className="h-5 w-5" aria-hidden="true" />
      <span className="hidden sm:inline">{t.whatsapp.tooltip}</span>
    </a>
  );
}
