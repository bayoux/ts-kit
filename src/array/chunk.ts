/**
 * Splits an array into chunks of at most `size` items.
 *
 * @example
 * chunk([1,2,3,4,5], 2) // [[1,2],[3,4],[5]]
 */
export function chunk<T>(arr: readonly T[], size: number): T[][] {
  if (size < 1) throw new RangeError("chunk: size must be ≥ 1");
  const result: T[][] = [];
  for (let i = 0; i < arr.length; i += size) {
    result.push(arr.slice(i, i + size));
  }
  return result;
}
