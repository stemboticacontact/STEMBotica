export const siteStyles = {
  spacing: "py-10 md:py-14",
  container: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",
  eyebrow: "text-xs font-bold uppercase tracking-wider",
  heading: "font-heading text-2xl font-bold leading-tight sm:text-3xl",
  pageTitle: "font-heading text-2xl font-bold leading-tight sm:text-3xl lg:text-4xl",
  intro: "mt-2 text-sm leading-relaxed sm:text-base",
  grid: "mt-7 grid gap-5 md:mt-8 lg:gap-6",
  card: "rounded-2xl border border-slate-200 bg-white shadow-xs",
  cardPadding: "p-5",
  cardHeading: "font-heading text-base font-bold leading-snug sm:text-lg",
  cardBody: "mt-2 text-sm leading-relaxed text-slate-600",
} as const;

export const formControl =
  "min-h-11 min-w-0 rounded-xl border border-slate-400 bg-white px-3 py-2 text-base font-normal text-slate-900 focus:border-brand-primary aria-invalid:border-red-700 sm:text-sm";

export const actionStyles = {
  purchase: "bg-brand-action text-white hover:bg-brand-action-hover",
  solid: "bg-brand-primary text-white hover:bg-brand-primary-dark",
  outline:
    "border border-brand-primary/25 bg-white text-brand-primary hover:border-brand-primary hover:bg-brand-primary-light",
} as const;

export const catalogueStyles = {
  search: formControl + " w-full pl-10",
  category:
    "min-h-11 rounded-full border border-brand-primary/25 bg-white px-3 text-sm font-medium hover:border-brand-primary aria-pressed:border-brand-primary aria-pressed:bg-brand-primary aria-pressed:text-white",
  toolbar: "flex flex-wrap items-center justify-between gap-3",
  options: "mt-3 grid gap-3 rounded-2xl border border-brand-primary/15 bg-white p-3 sm:grid-cols-2 lg:grid-cols-3 sm:p-4",
  resultLine:
    "my-2 flex min-h-11 items-center justify-between gap-2 text-sm text-slate-600",
  clear: "min-h-11 font-semibold text-brand-primary underline underline-offset-4",
} as const;
