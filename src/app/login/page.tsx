import type { Metadata } from "next";
import { AuthClient } from "@/components/commerce/AuthClient";
import { WorkspaceDirectory } from "@/components/workspaces/WorkspaceDirectory";

export const metadata: Metadata = {
  title: "Login & Sign Up",
  description: "Preview STEMBotica sign-in and explore six role-based workspaces.",
};

export default function LoginPage() {
  return (
    <section className="mx-auto grid max-w-7xl items-start gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[minmax(0,24rem)_minmax(0,1fr)] lg:px-8">
      <AuthClient />
      <WorkspaceDirectory />
    </section>
  );
}
