import type { Metadata } from "next";
import "@fontsource/poppins/600.css";
import "@fontsource/poppins/700.css";
import "@fontsource/poppins/400.css";
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/800.css";
import "@fontsource/noto-sans-devanagari/400.css";
import "@fontsource/noto-sans-devanagari/500.css";
import "@fontsource/noto-sans-devanagari/700.css";
import "./globals.css";
import { AppProvider } from "@/context/AppContext";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { AnalyticsPlaceholders } from "@/components/analytics/AnalyticsPlaceholders";

export const metadata: Metadata = {
  metadataBase: new URL("https://learn.stembotica.co.in"),
  title: {
    default: "STEMBotica Learn | Online Robotics, IoT, Arduino, Coding & AI Courses",
    template: "%s | STEMBotica Learn",
  },
  description:
    "Project-based online courses in Robotics, IoT, Arduino, Coding, and AI for Class 4 to 12 students across India — with optional hands-on hardware kits delivered home.",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://learn.stembotica.co.in",
    siteName: "STEMBotica Learn",
    title: "STEMBotica Learn | Project-Based STEM & Robotics Courses",
    description:
      "Learn Robotics, IoT, Arduino, Coding & AI by building real projects at home. Optional Course + Kit bundles for Class 4–12 students.",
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
          <SiteHeader />
          <div className="bg-[#183D35] px-4 py-2 text-center text-xs text-white">Course platform preview · Enrollment and payments are not yet live</div>
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <SiteFooter />
          <WhatsAppButton />
        </AppProvider>
      </body>
    </html>
  );
}
