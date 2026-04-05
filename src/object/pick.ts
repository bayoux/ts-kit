/**
 * Returns a new object with only the listed keys.
 *
 * @example
 * pick({ a:1, b:2, c:3 }, ['a','c']) // { a:1, c:3 }
 */
export function pick<T extends object, K extends keyof T>(
  obj: T,
  keys: readonly K[],
): Pick<T, K> {
  return Object.fromEntries(
    keys.filter((k) => k in obj).map((k) => [k, obj[k]]),
  ) as Pick<T, K>;
}
