"use client";

import { checkoutPreview } from "@/lib/checkout-preview";
import { release } from "@/data/release";
import React, { useState } from "react";
import Link from "next/link";
import { Menu, Search, ShoppingCart } from "lucide-react";

import { useApp } from "@/context/AppContext";
import { BrandLogo } from "./BrandLogo";
import { Account, Navigation, Announcement } from "./Navigation";
import { SearchModal } from "./SearchModal";
import { MobileDrawer } from "./MobileDrawer";

export function SiteHeader() {
  const ordering =
    checkoutPreview ||
    (release.pricing &&
      ((release.shipping && release.kitOrdering) || (release.authentication && release.paidEnrolment)));
  const { t, cartCount } = useApp();
  const [searchOpen, setSearchOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <>
      <Announcement />
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-4 sm:px-6 lg:px-8">
          <BrandLogo />

          <Navigation />
          <div className="flex items-center gap-0 sm:gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search courses and STEM kits"
              aria-haspopup="dialog"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl text-slate-700 transition-colors hover:bg-slate-100 hover:text-[#183D35] cursor-pointer"
            >
              <Search className="h-5 w-5" />
            </button>

            {ordering && (
              <Link
                href="/cart"
                aria-label={`${t.nav.cart} (${cartCount} items)`}
                className="relative inline-flex h-11 w-11 items-center justify-center rounded-xl text-slate-700 transition-colors hover:bg-slate-100 hover:text-[#183D35]"
              >
                <ShoppingCart className="h-5 w-5" />
                {cartCount > 0 && (
                  <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-brand-action px-1 text-[10px] font-bold text-white">
                    {cartCount}
                  </span>
                )}
              </Link>
            )}

            <Account />
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label={t.nav.openMenu}
              aria-haspopup="dialog"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-100 lg:hidden cursor-pointer"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {searchOpen && <SearchModal onClose={() => setSearchOpen(false)} />}
      {drawerOpen && <MobileDrawer onClose={() => setDrawerOpen(false)} />}
    </>
  );
}
