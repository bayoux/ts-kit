/**
 * Returns a new object without the listed keys.
 *
 * @example
 * omit({ a:1, b:2, c:3 }, ['b']) // { a:1, c:3 }
 */
export function omit<T extends object, K extends keyof T>(
  obj: T,
  keys: readonly K[],
): Omit<T, K> {
  const set = new Set<unknown>(keys);
  return Object.fromEntries(
    Object.entries(obj).filter(([k]) => !set.has(k)),
  ) as Omit<T, K>;
}
