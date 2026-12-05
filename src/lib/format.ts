export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getCoursePrice(
  courseOnlyPrice: number,
  coursePlusKitPrice: number | null,
  mode: "course-only" | "course-kit"
): number {
  if (mode === "course-kit" && coursePlusKitPrice !== null) {
    return coursePlusKitPrice;
  }
  return courseOnlyPrice;
}
