/**
 * Groups items by the key returned from `keyFn`.
 *
 * @example
 * groupBy(['one','two','three'], s => s.length)
 * // Map { 3 => ['one','two'], 5 => ['three'] }
 */
export function groupBy<T, K>(
  arr: readonly T[],
  keyFn: (item: T) => K,
): Map<K, T[]> {
  const map = new Map<K, T[]>();
  for (const item of arr) {
    const key = keyFn(item);
    const bucket = map.get(key) ?? [];
    bucket.push(item);
    map.set(key, bucket);
  }
  return map;
}
