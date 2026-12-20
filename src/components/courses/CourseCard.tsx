import type { PublicCourse } from "@/data/catalogue";
import { CatalogueCard } from "./CatalogueCard";

export function CourseCard({ course, spotlight = false }: { course: PublicCourse; spotlight?: boolean }) {
  return <CatalogueCard course={course} horizontal={spotlight} catalogueQuery="" />;
}
