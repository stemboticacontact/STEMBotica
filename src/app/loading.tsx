import { LoaderCircle } from "lucide-react";

export default function Loading() {
  return (
    <p
      role="status"
      className="flex min-h-48 items-center justify-center gap-3 font-medium text-brand-primary"
    >
      <LoaderCircle className="motion-safe:animate-spin" aria-hidden />
      Loading STEMBotica…
    </p>
  );
}
