"use client";
import { Button } from "@/components/ui/Button";

export default function PageError({ reset }: { reset: () => void }) {
  return (
    <section className="mx-auto max-w-xl px-5 py-16 text-center text-brand-primary">
      <h1 className="text-2xl font-bold">This page couldn’t load</h1>
      <p role="alert" className="my-5">
        Check your connection and try again. If the problem continues, contact support.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <Button onClick={reset}>Try again</Button>
        <Button variant="outline" href="/contact/">
          Contact support
        </Button>
      </div>
    </section>
  );
}
