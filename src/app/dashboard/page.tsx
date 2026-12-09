import type { Metadata } from "next";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { DashboardClient } from "@/components/commerce/DashboardClient";
import { WorkspaceDirectory } from "@/components/workspaces/WorkspaceDirectory";

export const metadata: Metadata = {
  title: "Workspace Previews",
  description: "Explore the six STEMBotica Learn workspace previews.",
  robots: { index: false },
};

export default function DashboardPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumb items={[{ label: "Workspaces" }]} />
      <h1 className="mb-5 text-3xl font-bold text-brand-primary sm:text-4xl">STEMBotica workspaces</h1>
      <WorkspaceDirectory />
      <div className="mt-12">
        <DashboardClient />
      </div>
    </section>
  );
}
