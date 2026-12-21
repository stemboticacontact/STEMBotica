import { AccountFrame } from "@/components/layout/AccountFrame";
import {siteConfig} from "@/data/site";
import type { Metadata } from "next";
import "@fontsource/poppins/600.css";
import "@fontsource/poppins/700.css";
import "@fontsource/poppins/400.css";
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/800.css";
import "./globals.css";
import { AppProvider } from "@/context/AppContext";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { AnalyticsPlaceholders } from "@/components/analytics/AnalyticsPlaceholders";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.subdomainUrl),
  icons: {icon: (process.env.NEXT_PUBLIC_BASE_PATH || "") + "/images/stembotica-logo.png"},
  title: {
    default: "STEMBotica Learn | Online Robotics, IoT, Arduino, Coding & AI Courses",
    template: "%s | STEMBotica Learn",
  },
  description:
    "Project-based online courses in Robotics, IoT, Arduino, Coding, and AI for learners across India.",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteConfig.subdomainUrl,
    siteName: "STEMBotica Learn",
    title: "STEMBotica Learn | Project-Based STEM & Robotics Courses",
    description:
      "Learn Robotics, IoT, Arduino, Coding & AI by building real projects at home. Explore simulations and compatible hardware kits.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col bg-[#F7F5EF] text-[#30343B] antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-[#183D35] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <AnalyticsPlaceholders />
        <AppProvider>
          <AccountFrame header={<SiteHeader />} footer={<><SiteFooter /><WhatsAppButton /></>}>
            {children}
          </AccountFrame>
        </AppProvider>
      </body>
    </html>
  );
}
