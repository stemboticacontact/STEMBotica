import React from "react";

type BadgeVariant = "primary" | "secondary" | "accent" | "green" | "neutral" | "warning" | "danger";

const badgeVariants: Record<BadgeVariant, string> = {
  primary: "bg-brand-primary-light text-brand-primary border-brand-secondary",
  secondary: "bg-[#EDF3EB] text-[#05668D] border-[#B6E6FA]",
  accent: "bg-[#FFF1E4] text-[#C23B0A] border-[#FAD0C0]",
  green: "bg-brand-green-light text-brand-green border-brand-secondary",
  neutral: "bg-slate-100 text-slate-700 border-slate-200",
  warning: "bg-amber-50 text-amber-950 border-amber-200",
  danger: "bg-red-50 text-red-900 border-red-200",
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
