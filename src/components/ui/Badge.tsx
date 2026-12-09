import React from "react";

type BadgeVariant = "primary" | "secondary" | "accent" | "green" | "neutral";

const badgeVariants: Record<BadgeVariant, string> = {
  primary: "bg-[#EAF0E9] text-[#183D35] border-[#A8C6B0]",
  secondary: "bg-[#EDF3EB] text-[#05668D] border-[#B6E6FA]",
  accent: "bg-[#FFF1E4] text-[#C23B0A] border-[#FAD0C0]",
  green: "bg-[#EAF3E9] text-[#246447] border-[#A8C6B0]",
  neutral: "bg-slate-100 text-slate-700 border-slate-200",
};

export function Badge({
  variant = "neutral",
  className = "",
  children,
}: {
  variant?: BadgeVariant;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium ${badgeVariants[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
