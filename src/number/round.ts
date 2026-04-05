/** Rounds `n` to `precision` decimal places. */
export function round(n: number, precision = 0): number {
  const factor = 10 ** precision;
  return Math.round(n * factor) / factor;
}
