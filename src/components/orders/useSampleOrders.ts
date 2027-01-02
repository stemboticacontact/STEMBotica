"use client";
import { useCallback, useEffect, useState } from "react";
import { purchaseUpdate, readSampleOrders } from "@/lib/order-session";
import type { SampleOrder } from "@/lib/purchase-results";

export function useSampleOrders() {
  const [result, setResult] = useState<{
    orders: SampleOrder[];
    state: "loading" | "ready" | "error";
  }>({ orders: [], state: "loading" });
  const refresh = useCallback(() => {
    try {
      setResult({ orders: readSampleOrders(), state: "ready" });
    } catch {
      setResult({ orders: [], state: "error" });
    }
  }, []);
  useEffect(() => {
    refresh();
    window.addEventListener("pageshow", refresh);
    window.addEventListener(purchaseUpdate, refresh);
    return () => {
      window.removeEventListener("pageshow", refresh);
      window.removeEventListener(purchaseUpdate, refresh);
    };
  }, [refresh]);
  return { ...result, refresh };
}
