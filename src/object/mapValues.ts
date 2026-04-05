/**
 * Maps over the values of an object, returning a new object.
 *
 * @example
 * mapValues({ a:1, b:2 }, v => v * 2) // { a:2, b:4 }
 */
export function mapValues<T extends object, R>(
  obj: T,
  fn: (value: T[keyof T], key: keyof T) => R,
): { [K in keyof T]: R } {
  return Object.fromEntries(
    (Object.entries(obj) as [keyof T, T[keyof T]][]).map(([k, v]) => [
      k,
      fn(v, k),
    ]),
  ) as { [K in keyof T]: R };
}
