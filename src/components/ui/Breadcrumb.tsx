import Link from "next/link";
import { ChevronRight } from "lucide-react";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumb({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-slate-600">
      <Link href="/" className="inline-flex min-h-9 items-center hover:underline">
        Home
      </Link>
      {items.map((item, index) => (
        <span key={item.label + index} className="inline-flex items-center gap-1.5">
          <ChevronRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
          {item.href ? (
            <Link href={item.href} className="inline-flex min-h-9 items-center hover:underline">
              {item.label}
            </Link>
          ) : (
            <span className="font-medium text-slate-800">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
