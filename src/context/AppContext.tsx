"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { en } from "@/data/locales/en";
import type { LocaleDictionary } from "@/data/locales/types";
import { catalogue, guides } from "@/data/catalogue";
import { insert, type CartItem } from "@/lib/products";
import {
  courseLine,
  kitLine,
  restoreCart,
  filterCart,
  offers,
} from "@/lib/preview-cart";
import { purchaseUpdate, readSampleOrders } from "@/lib/order-session";
import { purchasedCourseIds } from "@/lib/purchase-results";
import { readOrders, previewEnrolments } from "@/lib/preview-orders";
import {
  checkoutPreview,
  previewAccess,
  previewCoupons,
  previewQuoteLine,
  previewTax,
  scenarios,
  type PurchaseScenario,
} from "@/lib/checkout-preview";
import { checkoutQuote, type QuoteLine } from "@/lib/checkout-rules";

export type { CartItem };
type CartAddition = Omit<CartItem, "quantity">;

interface AppContextValue {
  t: LocaleDictionary;
  cart: CartItem[];
  cartCount: number;
  cartReady: boolean;
  lines: QuoteLine[];
  appliedCoupon: string | null;
  scenario: PurchaseScenario;
  setScenario: (scenario: PurchaseScenario) => void;
  accessFor: (slug: string) => "active" | "expired" | undefined;
  addToCart: (item: CartAddition) => void;
  addPurchase: (items: CartAddition[]) => void;
  removeFromCart: (id: string, purchaseMode: CartItem["purchaseMode"]) => void;
  updateQuantity: (
    id: string,
    purchaseMode: CartItem["purchaseMode"],
    qty: number,
  ) => void;
  acceptPrices: () => void;
  removePurchased: (ids: string[]) => void;
  applyCouponCode: (code: string) => {
    valid: boolean;
    message: string;
    percent: number;
  };
  clearCoupon: () => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
}
const AppContext = createContext<AppContextValue | undefined>(undefined);
const cartKey = "stembotica_learn_cart_v1";
const quoteKey = "stembotica.preview.checkout-v1";

function cataloguePrice(item: CartItem) {
  if (item.purchaseMode === "school-package") return item.unitPrice;
  if (item.itemType === "course") return courseLine(item.slug)?.unitPrice;
  const kit = guides.find((entry) => entry.id === item.id);
  return kit ? (kitLine(kit) ?? kitLine(kit, true))?.unitPrice : undefined;
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [scenario, setScenario] = useState<PurchaseScenario>("standard");
  const [legacyAccess, setLegacyAccess] = useState<ReadonlySet<string>>(
    new Set(),
  );
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);
  const accessFor = (slug: string) =>
    previewAccess(slug, scenario, legacyAccess);
  const lines = cart.map((item) =>
    previewQuoteLine(item, cataloguePrice(item), scenario, legacyAccess),
  );

  useEffect(() => {
    if (!checkoutPreview) return;
    try {
      const saved = JSON.parse(localStorage.getItem(cartKey) ?? "[]");
      if (Array.isArray(saved)) setCart(restoreCart(saved, true));
      const quote = JSON.parse(localStorage.getItem(quoteKey) ?? "null");
      if (quote && scenarios.some(([id]) => id === quote.scenario))
        setScenario(quote.scenario);
      if (
        quote &&
        previewCoupons.some(
          (item) => item.code === quote.coupon && item.approved,
        )
      )
        setAppliedCoupon(quote.coupon);
    } catch {
      /* Storage is optional. */
    }
    function refreshAccess() {
      const existing = new Set<string>();
      try {
        previewEnrolments(readOrders()).forEach((slug) => existing.add(slug));
      } catch {
        /* Legacy preview is optional. */
      }
      try {
        const ids = purchasedCourseIds(readSampleOrders());
        for (const course of catalogue)
          if (ids.includes(course.id)) existing.add(course.slug);
      } catch {
        /* A malformed sample cannot enable access. */
      }
      setLegacyAccess(existing);
    }
    refreshAccess();
    setHydrated(true);
    window.addEventListener(purchaseUpdate, refreshAccess);
    return () => window.removeEventListener(purchaseUpdate, refreshAccess);
  }, []);

  useEffect(() => {
    if (!checkoutPreview || !hydrated) return;
    try {
      localStorage.setItem(cartKey, JSON.stringify(cart));
      // Billing, recipient, payer and payment values never enter browser storage.
      localStorage.setItem(
        quoteKey,
        JSON.stringify({ scenario, coupon: appliedCoupon }),
      );
    } catch {
      /* Navigation still retains in-memory selections. */
    }
  }, [cart, appliedCoupon, scenario, hydrated]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(
      () => setToastMessage((prev) => (prev === msg ? null : prev)),
      3200,
    );
  };

  const addPurchase = (items: CartAddition[]) => {
    if (!checkoutPreview || !hydrated || !items.length) return;
    const allowed = items.filter(
      (item) => item.itemType !== "course" || !accessFor(item.slug),
    );
    if (!allowed.length) {
      showToast(
        accessFor(items[0].slug) === "expired"
          ? "Use renewal assistance for this course."
          : "Already enrolled in this preview course.",
      );
      return;
    }
    setCart((previous) =>
      filterCart(allowed.reduce((next, item) => insert(next, item), previous)),
    );
    const added = allowed.filter(
      (item) => !cart.some((current) => current.id === item.id),
    );
    showToast(
      added.length === 1
        ? `Added “${added[0].title}” to cart`
        : added.length > 1
          ? "Course and kit selections added to cart."
          : "Already in cart. Adjust kit quantities in your cart.",
    );
  };

  const removeFromCart: AppContextValue["removeFromCart"] = (
    id,
    purchaseMode,
  ) =>
    setCart((previous) =>
      filterCart(
        previous.filter(
          (item) => item.id !== id || item.purchaseMode !== purchaseMode,
        ),
      ),
    );

  const updateQuantity: AppContextValue["updateQuantity"] = (
    id,
    purchaseMode,
    qty,
  ) => {
    if (
      purchaseMode !== "kit-only" ||
      !Number.isInteger(qty) ||
      qty < 1 ||
      qty > 99
    )
      return;
    const line = lines.find(
      ({ item }) => item.id === id && item.purchaseMode === purchaseMode,
    );
    if (!line || qty > Math.max(1, line.stock)) return;
    setCart((previous) =>
      previous.map((item) =>
        item.id === id && item.purchaseMode === purchaseMode
          ? { ...item, quantity: qty }
          : item,
      ),
    );
  };

  function acceptPrices() {
    setCart((previous) =>
      previous.map((item) => {
        const line = lines.find((entry) => entry.item.id === item.id);
        return line ? { ...item, unitPrice: line.unitPrice / 100 } : item;
      }),
    );
  }

  function applyCouponCode(raw: string) {
    const code = raw.trim().toUpperCase();
    const discount = checkoutQuote(
      lines,
      offers,
      previewCoupons,
      code,
      undefined,
      new Date().toISOString().slice(0, 10),
      previewTax,
    ).coupon;
    if (discount.amount) setAppliedCoupon(code);
    const coupon = previewCoupons.find((item) => item.code === code);
    return {
      valid: discount.amount > 0,
      message: discount.message,
      percent:
        discount.amount && coupon?.type === "percent" ? coupon.amount : 0,
    };
  }

  return (
    <AppContext.Provider
      value={{
        t: en,
        cart,
        cartCount: cart.reduce((sum, item) => sum + item.quantity, 0),
        cartReady: hydrated,
        lines,
        appliedCoupon,
        scenario,
        setScenario,
        accessFor,
        addPurchase,
        addToCart: (item) => addPurchase([item]),
        removeFromCart,
        updateQuantity,
        acceptPrices,
        applyCouponCode,
        clearCoupon: () => setAppliedCoupon(null),
        removePurchased: (ids) => {
          setCart((previous) =>
            previous.filter((item) => !ids.includes(item.id)),
          );
          setAppliedCoupon(null);
        },
        toastMessage,
        showToast,
      }}
    >
      {children}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 left-1/2 z-50 max-w-[calc(100%-2rem)] -translate-x-1/2 rounded-2xl bg-slate-900 px-5 py-2.5 text-sm font-medium text-white shadow-lg sm:bottom-6"
        >
          {toastMessage}
        </div>
      )}
    </AppContext.Provider>
  );
}

export function useApp() {
  const value = useContext(AppContext);
  if (!value) throw new Error("useApp must be used inside AppProvider");
  return value;
}
