/**
 * Returns unique items using `===` by default, or a custom key function.
 *
 * @example
 * unique([1,2,1,3]) // [1,2,3]
 * unique(users, u => u.id)
 */
export function unique<T, K = T>(
  arr: readonly T[],
  keyFn: (item: T) => K = (item) => item as unknown as K,
): T[] {
  const seen = new Set<K>();
  const result: T[] = [];
  for (const item of arr) {
    const key = keyFn(item);
    if (!seen.has(key)) {
      seen.add(key);
      result.push(item);
    }
  }
  return result;
}
