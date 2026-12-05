import React from "react";

type BadgeVariant = "primary" | "secondary" | "accent" | "green" | "neutral";

const badgeVariants: Record<BadgeVariant, string> = {
  primary: "bg-[#EBF5FA] text-[#08547A] border-[#BBDFF0]",
  secondary: "bg-[#E6F7FD] text-[#05668D] border-[#B6E6FA]",
  accent: "bg-[#FFF1EC] text-[#C23B0A] border-[#FAD0C0]",
  green: "bg-[#EAF7ED] text-[#167F2E] border-[#BCE3C5]",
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
