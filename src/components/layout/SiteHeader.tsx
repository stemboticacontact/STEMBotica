"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ExternalLink, Menu, Search, ShoppingCart, User } from "lucide-react";
import { siteConfig } from "@/data/site";
import { useApp } from "@/context/AppContext";
import { BrandLogo } from "./BrandLogo";
import { LanguageToggle } from "./LanguageToggle";
import { SearchModal } from "./SearchModal";
import { MobileDrawer } from "./MobileDrawer";

export function SiteHeader() {
  const pathname = usePathname();
  const { t, cartCount } = useApp();
  const [searchOpen, setSearchOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <>
      {/* Top utility bar with KIET affiliation & link back to stembotica.co.in */}
      <div className="border-b border-slate-200 bg-[#EBF5FA] text-xs text-slate-700">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-1.5 sm:px-6 lg:px-8">
          <p className="min-w-0 truncate font-medium text-[#08547A]">
            {siteConfig.affiliation}
          </p>
          <a
            href={siteConfig.mainSiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1 font-semibold text-[#08547A] hover:text-[#F2541B] transition-colors"
          >
            <span>{t.nav.backToMainSite}</span>
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-4 sm:px-6 lg:px-8">
          <BrandLogo />

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1">
            {siteConfig.navLinks.map((item) => {
              const active =
                pathname === item.href ||
                pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  className={`rounded-xl px-3.5 py-2 text-sm font-medium transition-colors ${
                    active
                      ? "bg-[#EBF5FA] font-semibold text-[#08547A]"
                      : "text-slate-700 hover:bg-slate-100 hover:text-[#08547A]"
                  }`}
                >
                  {t.nav[item.key]}
                </Link>
              );
            })}
          </nav>

          {/* Header Actions */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <div className="hidden md:block">
              <LanguageToggle />
            </div>

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search courses"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-slate-700 transition-colors hover:bg-slate-100 hover:text-[#08547A] cursor-pointer"
            >
              <Search className="h-5 w-5" />
            </button>

            <Link
              href="/cart"
              aria-label={`${t.nav.cart} (${cartCount} items)`}
              className="relative inline-flex h-10 w-10 items-center justify-center rounded-xl text-slate-700 transition-colors hover:bg-slate-100 hover:text-[#08547A]"
            >
              <ShoppingCart className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#F2541B] px-1 text-[10px] font-bold text-white">
                  {cartCount}
                </span>
              )}
            </Link>

            <Link
              href="/login"
              className="hidden sm:inline-flex min-h-10 items-center gap-1.5 rounded-xl bg-[#08547A] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#06405E]"
            >
              <User className="h-4 w-4" aria-hidden="true" />
              <span>{t.nav.login}</span>
            </Link>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label={t.nav.openMenu}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-100 lg:hidden cursor-pointer"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
      <MobileDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </>
  );
}
