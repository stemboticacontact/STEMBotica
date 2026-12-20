// Presentation only. The learning service must authorise every request independently.
export type Access = { progress: number; expiresAt: string };
export function activeAccess(value: unknown, courseId: string, now = Date.now()): Access | null {
  if (!value || typeof value !== "object") return null;
  const row = value as Record<string, unknown>;
  if (
    row.courseId !== courseId ||
    row.status !== "enrolled" ||
    typeof row.progress !== "number" ||
    !Number.isFinite(row.progress) ||
    row.progress < 0 ||
    row.progress > 100 ||
    typeof row.expiresAt !== "string" ||
    !(Date.parse(row.expiresAt) > now)
  )
    return null;
  return { progress: row.progress, expiresAt: row.expiresAt };
}
