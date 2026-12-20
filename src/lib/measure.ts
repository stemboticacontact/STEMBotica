type EventName =
  | "home_view"
  | "explore_courses"
  | "course_overview"
  | "stage_selected"
  | "recommendation"
  | "featured_view"
  | "featured_click"
  | "challenge_start"
  | "challenge_step"
  | "challenge_restart"
  | "challenge_complete"
  | "related_course"
  | "kit"
  | "certificate_sample"
  | "school"
  | "faq"
  | "whatsapp";
type Listener = (event: EventName, contentId?: string) => void;
let sink: Listener | undefined;
export function configureMeasurement(listener?: Listener) {
  sink = listener;
}
export function measure(...args: Parameters<Listener>) {
  try {
    sink?.(...args);
  } catch {
    /* Measurement must never interrupt learning. */
  }
}
