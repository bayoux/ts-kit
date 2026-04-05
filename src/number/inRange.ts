/** Checks if `n` is between `min` and `max` (inclusive by default). */
export function inRange(
  n: number,
  min: number,
  max: number,
  inclusive = true,
): boolean {
  return inclusive ? n >= min && n <= max : n > min && n < max;
}
