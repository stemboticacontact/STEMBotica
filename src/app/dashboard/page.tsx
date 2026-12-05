import type { Metadata } from "next";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { DashboardClient } from "@/components/commerce/DashboardClient";

export const metadata: Metadata = {
  title: "My Courses (Demo)",
  description: "Mock student learning dashboard preview for STEMBotica Learn.",
};

export default function DashboardPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumb items={[{ label: "My Courses" }]} />
      <DashboardClient />
    </section>
  );
}
