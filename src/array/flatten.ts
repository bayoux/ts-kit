/**
 * Flattens a nested array one level deep (or `depth` levels).
 *
 * @example
 * flatten([[1,2],[3,[4]]]) // [1,2,3,[4]]
 */
export function flatten<T>(
  arr: readonly T[],
  depth = 1,
): FlatArray<T[], number>[] {
  return arr.flat(depth);
}
