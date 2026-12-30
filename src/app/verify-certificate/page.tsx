import { Suspense } from "react";
import Link from "next/link";
import { VerificationForm } from "./verification-form";

export const metadata = {
  title: "Verify a STEMBotica certificate",
  description: "Check the verification status of a STEMBotica certificate by ID.",
};

export default function Page() {
  return (
    <section className="mx-auto max-w-2xl px-4 py-14 text-brand-primary sm:py-20">
      <div className="space-y-5 rounded-3xl border border-brand-primary/15 bg-white p-5 shadow-sm sm:p-8">
        <h1 className="text-2xl font-bold sm:text-3xl">Verify a certificate</h1>
        <p className="text-sm leading-relaxed text-slate-700">
          Enter the certificate ID or open this page by scanning the QR code on the certificate.
        </p>
        <Suspense fallback={<p role="status">Loading verification form…</p>}>
          <VerificationForm />
        </Suspense>
        <Link
          href="/contact/#enquiry"
          className="inline-flex min-h-11 items-center text-sm font-semibold underline"
        >
          Contact STEMBotica
        </Link>
      </div>
    </section>
  );
}
