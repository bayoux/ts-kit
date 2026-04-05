/**
 * Checks if `value` is a plain object — created by the `Object` constructor
 * or one with a `[[Prototype]]` of `null`.
 *
 * @param value - The value to check.
 * @returns Returns `true` if `value` is a plain object, else `false`.
 *
 * @example
 * isPlainObject({ x: 0 })           // => true
 * isPlainObject(Object.create(null)) // => true
 * isPlainObject(new Date())          // => false
 * isPlainObject([1, 2, 3])          // => false
 */
export const isPlainObject = (
  value: unknown,
): value is Record<string, unknown> => {
  if (typeof value !== "object" || value === null) return false;
  const proto = Object.getPrototypeOf(value) as unknown;
  return proto === null || proto === Object.prototype;
};
