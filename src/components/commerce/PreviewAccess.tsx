"use client";
import Link from "next/link";
import { useSandbox } from "@/lib/useSandbox";
export function PreviewAccess({ children }: { children: React.ReactNode }) {
  const { testing } = useSandbox();
  if (!testing)
    return (
      <div className="space-y-4">
        <p>Online orders are closed. You can still watch a course overview or ask about compatible kits.</p>
        <Link className="block font-semibold text-brand-green underline" href="/courses">
          Explore Courses
        </Link>
        <Link className="block font-semibold text-brand-green underline" href="/kits">
          Explore STEM Kits
        </Link>
        <Link className="block font-semibold text-brand-green underline" href="/contact">
          Contact STEMBotica
        </Link>
      </div>
    );
  return children;
}
