/**
 * Zips multiple arrays together.
 *
 * @example
 * zip([1,2], ['a','b']) // [[1,'a'],[2,'b']]
 */
export function zip<T extends readonly unknown[][]>(
  ...arrays: { [K in keyof T]: readonly T[K][number][] }
): { [K in keyof T]: T[K][number] }[] {
  const length = Math.min(...arrays.map((a) => a.length));
  return Array.from({ length }, (_, i) => arrays.map((a) => a[i])) as {
    [K in keyof T]: T[K][number];
  }[];
}
