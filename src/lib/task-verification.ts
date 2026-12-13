export const TASK_VERIFY_DELAY = 6000;
export function taskVisitReady(openedAt: string | null, now: number) {
  if (!openedAt) return false;
  const opened = Date.parse(openedAt);
  return Number.isFinite(opened) && now - opened >= TASK_VERIFY_DELAY;
}