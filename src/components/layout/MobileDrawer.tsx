"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { X, ExternalLink, ShoppingCart, User } from "lucide-react";
import { siteConfig } from "@/data/site";
import { useApp } from "@/context/AppContext";
import { BrandLogo } from "./BrandLogo";
import { LanguageToggle } from "./LanguageToggle";

export function MobileDrawer({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { t, cartCount } = useApp();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation"
    >
      <div
        className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs"
        onClick={onClose}
      />
      <div className="fixed inset-y-0 right-0 flex w-full max-w-xs flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
          <BrandLogo showSubdomainBadge={false} />
          <button
            type="button"
            onClick={onClose}
            aria-label={t.nav.closeMenu}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-slate-600 hover:bg-slate-100 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav aria-label="Mobile menu" className="flex-1 overflow-y-auto px-4 py-4">
          <ul className="space-y-1">
            {siteConfig.navLinks.map((item) => (
              <li key={item.key}>
                <Link
                  href={item.href}
                  onClick={onClose}
                  className="flex min-h-11 items-center rounded-xl px-3.5 py-2.5 text-base font-medium text-slate-800 transition-colors hover:bg-[#EAF0E9] hover:text-[#183D35]"
                >
                  {t.nav[item.key]}
                </Link>
              </li>
            ))}
          </ul>

          <div className="my-4 border-t border-slate-200 pt-4 space-y-2">
            <Link
              href="/cart"
              onClick={onClose}
              className="flex min-h-11 items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-800 hover:bg-slate-100"
            >
              <span className="inline-flex items-center gap-2">
                <ShoppingCart className="h-4 w-4 text-[#183D35]" />
                {t.nav.cart}
              </span>
              {cartCount > 0 && (
                <span className="rounded-full bg-[#B84B0B] px-2 py-0.5 text-xs font-semibold text-white">
                  {cartCount}
                </span>
              )}
            </Link>

            <Link
              href="/dashboard"
              onClick={onClose}
              className="flex min-h-11 items-center gap-2 rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-800 hover:bg-slate-100"
            >
              <User className="h-4 w-4 text-[#183D35]" />
              {t.nav.dashboard}
            </Link>

            <Link
              href="/login"
              onClick={onClose}
              className="flex min-h-11 items-center justify-center rounded-xl bg-[#183D35] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#102D27]"
            >
              {t.nav.login}
            </Link>
          </div>

          <div className="mt-4 flex items-center justify-between rounded-xl bg-slate-50 px-3.5 py-3">
            <span className="text-xs font-medium text-slate-600">Language</span>
            <LanguageToggle compact />
          </div>
        </nav>

        <div className="border-t border-slate-200 bg-slate-50 px-4 py-3">
          <a
            href={siteConfig.mainSiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#183D35] hover:underline"
          >
            {t.nav.backToMainSite}
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
