"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { en } from "@/data/locales/en";
import type { LocaleDictionary } from "@/data/locales/types";

import { insert, totals, type CartItem } from "@/lib/products";
import { restoreCart, filterCart, offers } from "@/lib/preview-cart";
import { readOrders, previewEnrolments } from "@/lib/preview-orders";
export type { CartItem };

interface AppContextValue {
  t: LocaleDictionary;
  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  appliedCoupon: string | null;
  discountPercent: number;
  addToCart: (item: Omit<CartItem, "quantity">) => void;
  removeFromCart: (id: string, purchaseMode: CartItem["purchaseMode"]) => void;
  updateQuantity: (id: string, purchaseMode: CartItem["purchaseMode"], qty: number) => void;
  clearCart: () => void;
  applyCouponCode: (code: string) => { valid: boolean; message: string; percent: number };
  clearCoupon: () => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

const CART_STORAGE_KEY = "stembotica_learn_cart_v1";

/**
 * Mock coupon / school batch codes for UI demonstration only.
 * // TODO: Replace with server-validated promo & school batch code lookup later.
 */
const MOCK_COUPONS: Record<string, { percent: number; label: string }> = {
  STEM10: { percent: 10, label: "STEMBotica Partner (10% off)" },
  SCHOOL20: { percent: 20, label: "Partner School Batch Code (20% off)" },
  STEM15: { percent: 15, label: "Welcome STEM Discount (15% off)" },
};

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [discountPercent, setDiscountPercent] = useState<number>(0);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const savedCart = window.localStorage.getItem(CART_STORAGE_KEY);
      if (savedCart) {
        const parsed = JSON.parse(savedCart);
        if (Array.isArray(parsed)) {
          setCart(restoreCart(parsed));
        }
      }
    } catch {
      // Ignore storage errors in restricted browsers
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage errors
    }
  }, [cart, hydrated]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3200);
  };

  const addToCart = (newItem: Omit<CartItem, "quantity">) => {
    if (newItem.purchaseMode === "course-only") {
      try {
        if (previewEnrolments(readOrders()).has(newItem.slug)) {
          showToast("Already enrolled in this preview course.");
          return;
        }
      } catch {
        showToast("Unable to check preview orders.");
        return;
      }
    }
    setCart((prev) => filterCart(insert(prev, newItem)));
    showToast(
      cart.some((item) => item.id === newItem.id)
        ? "Already in cart. Adjust kit quantities in your cart."
        : `Added “${newItem.title}” to cart`,
    );
  };

  const removeFromCart = (id: string, purchaseMode: CartItem["purchaseMode"]) => {
    setCart((prev) =>
      filterCart(prev.filter((item) => !(item.id === id && item.purchaseMode === purchaseMode))),
    );
  };

  const updateQuantity = (id: string, purchaseMode: CartItem["purchaseMode"], qty: number) => {
    if (purchaseMode === "course-only" && qty > 1) return;
    if (qty <= 0) {
      removeFromCart(id, purchaseMode);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.id === id && item.purchaseMode === purchaseMode ? { ...item, quantity: qty } : item,
      ),
    );
  };

  const clearCart = () => {
    setCart([]);
    setAppliedCoupon(null);
    setDiscountPercent(0);
  };

  const applyCouponCode = (rawCode: string) => {
    const normalized = rawCode.trim().toUpperCase();
    if (!normalized) {
      return { valid: false, message: "Please enter a coupon or school batch code.", percent: 0 };
    }
    const match = MOCK_COUPONS[normalized];
    if (!match) {
      return {
        valid: false,
        message: `Code "${normalized}" is not valid. Try sample code SCHOOL20 or STEM10.`,
        percent: 0,
      };
    }
    setAppliedCoupon(normalized);
    setDiscountPercent(match.percent);
    return {
      valid: true,
      message: `Applied ${normalized}: ${match.label}`,
      percent: match.percent,
    };
  };

  const clearCoupon = () => {
    setAppliedCoupon(null);
    setDiscountPercent(0);
  };

  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart]);

  const cartSubtotal = useMemo(() => totals(cart, offers).subtotal, [cart]);

  const t = en;

  return (
    <AppContext.Provider
      value={{
        t,
        cart,
        cartCount,
        cartSubtotal,
        appliedCoupon,
        discountPercent,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        applyCouponCode,
        clearCoupon,
        toastMessage,
        showToast,
      }}
    >
      {children}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 left-1/2 z-50 -translate-x-1/2 rounded-full bg-slate-900 px-5 py-2.5 text-sm font-medium text-white shadow-lg sm:bottom-6"
        >
          {toastMessage}
        </div>
      )}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error("useApp must be used inside AppProvider");
  }
  return ctx;
}
