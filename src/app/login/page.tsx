import { siteStyles } from "@/lib/siteStyles";
import type { Metadata } from "next";
import { AuthClient } from "@/components/commerce/AuthClient";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Sign In",
  robots: { index: false },
  description: "Preview STEMBotica sign-in and explore six role-based workspaces.",
};

function roboticsPilotHref() {
  const external = process.env.NEXT_PUBLIC_LMS_URL;
  if (external) {
    try {
      const link = new URL(external);
      if (link.protocol === "https:" && !link.username && !link.password) return link.href;
    } catch { /* Omit an invalid deployment link. */ }
  }
  if (process.env.NEXT_PUBLIC_LMS_ENABLED === "1") {
    return `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/lms/`;
  }
}

export default function LoginPage() {
  const pilotHref = roboticsPilotHref();
  return (
    <section className={`${siteStyles.spacing} mx-auto max-w-5xl px-4`}>
      <div className={`${siteStyles.card} grid overflow-hidden md:grid-cols-2`}>
        <aside className="relative flex min-h-52 flex-col justify-end overflow-hidden bg-brand-primary px-7 py-8 text-white md:p-10">
          <Image src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/hero-workshop-v2.webp`} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#102d27] via-[#102d27]/75 to-transparent"/>
          <div className="relative">
            <h2 className={siteStyles.cardHeading}>Your learning workspace</h2>
            <p className="mt-2 text-sm leading-relaxed">Explore lessons, projects, and school dashboards with a demo account.</p>
            {pilotHref && (
              <a href={pilotHref} className="mt-4 inline-block rounded-lg bg-white px-4 py-2 font-semibold text-brand-primary">
                Sign in to the Robotics pilot
              </a>
            )}
          </div>
        </aside>
        <AuthClient />
      </div>
    </section>
  );
}
