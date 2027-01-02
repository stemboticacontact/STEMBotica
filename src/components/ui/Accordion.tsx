"use client";
import { measure } from "@/lib/measure";

import React, { useId, useState } from "react";
import { ChevronDown } from "lucide-react";

export interface AccordionItem {
  id: string;
  title: string;
  content: React.ReactNode;
}

export function Accordion({ items, defaultOpenId }: { items: AccordionItem[]; defaultOpenId?: string }) {
  const prefix = useId();
  const [openId, setOpenId] = useState<string | null>(defaultOpenId ?? items[0]?.id ?? null);

  return (
    <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id}>
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={prefix + item.id}
              onClick={() => {
                if (!isOpen && item.id.startsWith("faq-")) measure("faq", item.id);
                setOpenId(isOpen ? null : item.id);
              }}
              className="flex w-full items-center justify-between gap-4 px-4 py-3.5 text-left font-medium text-brand-primary transition-colors hover:bg-brand-primary-light focus-visible:outline-offset-[-3px] sm:px-5"
            >
              <span className="text-sm sm:text-base font-semibold">{item.title}</span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-brand-primary transition-transform duration-150 ${
                  isOpen ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>
            <div
              id={prefix + item.id}
              inert={!isOpen}
              aria-hidden={!isOpen}
              className={`grid motion-safe:transition-[grid-template-rows] duration-200 ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
            >
              <div className="overflow-hidden">
                <div className="px-4 pb-4 pt-1 text-sm leading-relaxed text-slate-600 sm:px-5">{item.content}</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
