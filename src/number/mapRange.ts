/** Maps `n` from range [inMin, inMax] to [outMin, outMax]. */
export function mapRange(
  n: number,
  inMin: number,
  inMax: number,
  outMin: number,
  outMax: number,
): number {
  return outMin + ((n - inMin) / (inMax - inMin)) * (outMax - outMin);
}
