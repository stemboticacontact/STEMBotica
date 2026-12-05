"use client";

import Link from "next/link";
import { ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/data/site";
import { useApp } from "@/context/AppContext";
import { BrandLogo } from "./BrandLogo";

export function SiteFooter() {
  const { t } = useApp();

  return (
    <footer className="border-t border-slate-200 bg-slate-900 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <BrandLogo inverted />
            <p className="text-sm leading-relaxed text-slate-400">
              {t.footer.description}
            </p>
            <a
              href={siteConfig.mainSiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-xs font-semibold text-white transition-colors hover:border-[#38B6E8] hover:text-[#38B6E8]"
            >
              <span>{t.footer.backToMainSite}</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          {/* Explore Links */}
          <div>
            <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">
              {t.footer.quickLinksTitle}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/courses" className="hover:text-[#38B6E8] transition-colors">
                  All Courses
                </Link>
              </li>
              <li>
                <Link href="/kits" className="hover:text-[#38B6E8] transition-colors">
                  Hardware Kits & Bundles
                </Link>
              </li>
              <li>
                <Link href="/for-schools" className="hover:text-[#38B6E8] transition-colors">
                  For Schools & Labs
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#38B6E8] transition-colors">
                  About STEMBotica
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-[#38B6E8] transition-colors">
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
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#38B6E8]" aria-hidden="true" />
                <span>{siteConfig.location.addressPlaceholder}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#38B6E8]" aria-hidden="true" />
                <span>{siteConfig.contact.phonePlaceholder}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#38B6E8]" aria-hidden="true" />
                <span>{siteConfig.contact.emailPlaceholder}</span>
              </li>
            </ul>
            <div className="mt-4 flex flex-wrap gap-2">
              {siteConfig.socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="rounded-lg border border-slate-700 px-2.5 py-1 text-xs font-medium text-slate-300 hover:border-slate-500 hover:text-white"
                >
                  {social.label} [Placeholder]
                </a>
              ))}
            </div>
          </div>

          {/* Legal & Affiliation */}
          <div>
            <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">
              {t.footer.legalTitle}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/legal/terms" className="hover:text-[#38B6E8] transition-colors">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link href="/legal/privacy" className="hover:text-[#38B6E8] transition-colors">
                  Privacy Policy (Parental Consent)
                </Link>
              </li>
              <li>
                <Link href="/legal/refund" className="hover:text-[#38B6E8] transition-colors">
                  Refund & Kit Return Policy
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#38B6E8] transition-colors">
                  Parent & School Support
                </Link>
              </li>
            </ul>
            <div className="mt-4 rounded-xl border border-slate-800 bg-slate-800/60 p-3 text-xs text-slate-400">
              {t.footer.affiliationNote}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-800 pt-6 text-xs text-slate-400 sm:flex-row">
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
