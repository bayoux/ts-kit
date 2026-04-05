/** Clamps `n` between `min` and `max` (inclusive). */
export function clamp(n: number, min: number, max: number): number {
  return Math.min(Math.max(n, min), max);
}
