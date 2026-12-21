import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/data/site";

/**
 * ============================================================================
 * BRAND LOGO COMPONENT — REPLACE [logo file] HERE
 * ============================================================================
 * Currently renders the STEMBotica mascot icon (/images/stembotica-logo.png)
 * paired with the "STEMBotica" wordmark.
 * To swap the logo with a custom horizontal SVG/PNG wordmark later, replace
 * the <Image> and wordmark span inside this single component.
 */
export function BrandLogo({
  showSubdomainBadge = true,
  inverted = false,
}: {
  showSubdomainBadge?: boolean;
  inverted?: boolean;
}) {
  return (
    <Link
      href="/"
      className="inline-flex items-center gap-2.5 rounded-lg py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183D35]"
      aria-label="STEMBotica Learn Home"
    >
      <Image
        src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/stembotica-logo.png`}
        alt="STEMBotica Mascot Logo"
        width={38}
        height={48}
        className="h-9 w-auto shrink-0 object-contain sm:h-10"
        priority
      />
      <div className="flex flex-col leading-none">
        <span
          className={`font-heading text-lg font-bold tracking-tight sm:text-xl ${
            inverted ? "text-white" : "text-[#183D35]"
          }`}
        >
          STEM<span className={inverted ? "ml-0.5 text-brand-accent" : "ml-0.5 text-[#B84B0B]"}>Botica</span>
        </span>
        {showSubdomainBadge && (
          <span
            className={`mt-0.5 text-[10px] font-medium tracking-wide ${
              inverted ? "text-slate-300" : "text-slate-500"
            }`}
          >
            {siteConfig.brandTagline}
          </span>
        )}
      </div>
    </Link>
  );
}
