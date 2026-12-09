"use client";

import Link from "next/link";
import { ExternalLink, MapPin } from "lucide-react";
import { siteConfig } from "@/data/site";
import { useApp } from "@/context/AppContext";
import { BrandLogo } from "./BrandLogo";

export function SiteFooter() {
  const { t } = useApp();

  return (
    <footer className="border-t border-slate-200 bg-[#183D35] text-slate-200">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <BrandLogo inverted />
            <p className="text-sm leading-relaxed text-slate-200">
              {t.footer.description}
            </p>
            <a
              href={siteConfig.mainSiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-[#102D27] px-3 py-2 text-xs font-semibold text-white transition-colors hover:border-[#A8C6B0] hover:text-[#A8C6B0]"
            >
              <span>{t.footer.backToMainSite}</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <nav aria-label="Social profiles" className="mt-4 flex flex-wrap gap-3 text-sm">{siteConfig.socialLinks.map(profile => <a key={profile.label} href={profile.href} className="underline">{profile.label}</a>)}</nav>
          </div>

          {/* Explore Links */}
          <div>
            <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">
              {t.footer.quickLinksTitle}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/courses" className="hover:text-[#A8C6B0] transition-colors">
                  All Courses
                </Link>
              </li>
              <li>
                <Link href="/kits" className="hover:text-[#A8C6B0] transition-colors">
                  Hardware Kits & Bundles
                </Link>
              </li>
              <li>
                <Link href="/for-schools" className="hover:text-[#A8C6B0] transition-colors">
                  For Schools & Labs
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#A8C6B0] transition-colors">
                  About STEMBotica
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-[#A8C6B0] transition-colors">
                  My Courses (Demo)
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Location */}
          <div>
            <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">
              Contact & Location
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-slate-200">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#A8C6B0]" aria-hidden="true" />
                <span>{siteConfig.location.addressPlaceholder}</span>
              </li>

              <li><Link href="/contact" className="underline">Contact &amp; course enquiries</Link></li>
            </ul>

          </div>

          {/* Legal & Affiliation */}
          <div>
            <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">
              {t.footer.legalTitle}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/legal/terms" className="hover:text-[#A8C6B0] transition-colors">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link href="/legal/privacy" className="hover:text-[#A8C6B0] transition-colors">
                  Privacy Policy (Parental Consent)
                </Link>
              </li>
              <li>
                <Link href="/legal/refund" className="hover:text-[#A8C6B0] transition-colors">
                  Refund & Kit Return Policy
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#A8C6B0] transition-colors">
                  Parent & School Support
                </Link>
              </li>
            </ul>
            <div className="mt-4 rounded-xl border border-[#A8C6B0]/30 bg-[#102D27]/60 p-3 text-xs text-slate-200">
              {t.footer.affiliationNote}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[#A8C6B0]/30 pt-6 text-xs text-slate-200 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {t.footer.rights}
          </p>
          <p>
            Course portal on <span className="text-slate-200">learn.stembotica.co.in</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
