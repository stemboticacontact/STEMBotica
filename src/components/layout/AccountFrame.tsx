"use client";

import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BrandLogo } from "./BrandLogo";

export function AccountFrame({
  header,
  footer,
  children,
}: {
  header: React.ReactNode;
  footer: React.ReactNode;
  children: React.ReactNode;
}) {
  const path = usePathname();
  const minimal = /^\/(login|register|forgot-password)\/?$/.test(path);
  if (/^\/dashboard\/(student|school-admin|super-admin|platform-admin)\/?$/.test(path)) return <main id="main-content">{children}</main>;
  return (
    <>
      {minimal ? (
        <header className="border-b border-black/5 bg-white">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-1 px-3 py-3 sm:px-6">
            <BrandLogo showSubdomainBadge={false} />
            <Link
              href="/"
              className="flex min-h-11 items-center gap-1 text-xs font-semibold text-brand-primary hover:underline sm:text-sm"
            >
              <ArrowLeft size={16} aria-hidden /> Back to home
            </Link>
          </div>
        </header>
      ) : (
        header
      )}
      <main id="main-content" className="flex-1">
        {children}
      </main>
      {!minimal && footer}
    </>
  );
}
