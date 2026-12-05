import type { Metadata } from "next";
import { AuthClient } from "@/components/commerce/AuthClient";

export const metadata: Metadata = {
  title: "Login & Sign Up",
  description: "STEMBotica student and parent portal login UI preview.",
};

export default function LoginPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <AuthClient />
    </section>
  );
}
