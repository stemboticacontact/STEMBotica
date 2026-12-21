import { siteStyles } from "@/lib/siteStyles";
import Link from "next/link";
import { Compass, Home, Search, Package } from "lucide-react";

export default function NotFound() {
  return (
    <section
      className={`${siteStyles.spacing} mx-auto flex max-w-3xl flex-col items-center px-4 text-center sm:px-6 lg:px-8`}
    >
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#EAF0E9] text-[#183D35]">
        <Compass className="h-8 w-8" aria-hidden="true" />
      </div>
      <p className="mt-5 text-xs font-bold uppercase tracking-widest text-[#a3420b]">Error 404</p>
      <h1 className={`${siteStyles.pageTitle} mt-2 text-brand-primary`}>Page not found</h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-600 sm:text-base">
        The page you&apos;re looking for may have moved or the link has a typo. Let&apos;s get you back to our
        courses and kits.
      </p>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#183D35] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#102D27]"
        >
          <Home className="h-4 w-4" aria-hidden="true" />
          Back to Home
        </Link>
        <Link
          href="/courses"
          className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#B84B0B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#a3420b]"
        >
          <Search className="h-4 w-4" aria-hidden="true" />
          Browse Courses
        </Link>
        <Link
          href="/kits/"
          className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-brand-primary px-5 py-2.5 text-sm font-semibold text-brand-primary hover:bg-brand-primary-light"
        >
          <Package size={16} aria-hidden />
          Browse STEM Kits
        </Link>
      </div>
    </section>
  );
}
