import Link from "next/link";
import { Compass, Home, Search } from "lucide-react";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-3xl flex-col items-center px-4 py-20 text-center sm:px-6 lg:px-8">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#EBF5FA] text-[#08547A]">
        <Compass className="h-8 w-8" aria-hidden="true" />
      </div>
      <p className="mt-5 text-xs font-bold uppercase tracking-widest text-[#F2541B]">
        Error 404
      </p>
      <h1 className="mt-2 font-heading text-3xl font-bold text-slate-900 sm:text-4xl">
        Oops! That Circuit Path Wasn&apos;t Found
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-600 sm:text-base">
        The page you&apos;re looking for may have moved or the link has a typo. Let&apos;s get you
        back to our courses and kits.
      </p>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#08547A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#06405E]"
        >
          <Home className="h-4 w-4" aria-hidden="true" />
          Back to Home
        </Link>
        <Link
          href="/courses"
          className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#F2541B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#D9440E]"
        >
          <Search className="h-4 w-4" aria-hidden="true" />
          Browse Courses
        </Link>
      </div>
    </section>
  );
}
