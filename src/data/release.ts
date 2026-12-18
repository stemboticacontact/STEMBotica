export type ReleaseMode = "testing" | "prelaunch" | "production";
export function availability(mode: ReleaseMode) {
  // Production still needs an approved service for each capability.
  const approved = {
    pricing: false,
    paidEnrolment: false,
    kitOrdering: false,
    shipping: false,
    certificates: false,
    liveAssessments: false,
    authentication: false,
    schoolSeats: false,
  };
  return {
    mode,
    publishLessons: true,
    allowSandbox: mode !== "production",
    ...(Object.fromEntries(
      Object.entries(approved).map(([key, enabled]) => [key, mode === "production" && enabled]),
    ) as typeof approved),
  };
}
const mode = process.env.NEXT_PUBLIC_RELEASE_MODE;
export const release = availability(mode === "testing" || mode === "production" ? mode : "prelaunch");

export type Publication = "draft" | "under review" | "published" | "archived";
export type WindowDates = { starts?: string; ends?: string };
export function activeNow({ starts, ends }: WindowDates, now = Date.now()) {
  return (!starts || Date.parse(starts) <= now) && (!ends || now < Date.parse(ends));
}
export const announcements: (WindowDates & {
  id: string;
  enabled: boolean;
  title: string;
  description: string;
  link?: { label: string; href: string };
  dismissible: boolean;
})[] = [];

export function selectFeatured<
  T extends { publicationStatus: Publication; featured: boolean; featuredOrder: number },
>(items: T[]) {
  return items
    .filter((item) => item.publicationStatus === "published" && item.featured)
    .sort((a, b) => a.featuredOrder - b.featuredOrder)
    .slice(0, 6);
}
export function columns(count: number) {
  if (count === 1) return "";
  if (count === 2 || count === 4) return "sm:grid-cols-2";
  return "sm:grid-cols-2 lg:grid-cols-3";
}
