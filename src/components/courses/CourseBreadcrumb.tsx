"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { catalogueKeys } from "./catalogueKeys";

function trail(title: string, query = "") {
  return <Breadcrumb items={[{ label: "Courses", href: "/courses/" + query }, { label: title }]} />;
}

function FilteredTrail({ title }: { title: string }) {
  const params = useSearchParams();
  return trail(title, catalogueKeys(params));
}

export function CourseBreadcrumb({ title }: { title: string }) {
  return (
    <Suspense fallback={trail(title)}>
      <FilteredTrail title={title} />
    </Suspense>
  );
}
