/**
 * Checks if `value` is classified as a `string` primitive or object.
 *
 * @param value - The value to check.
 * @returns Returns `true` if `value` is a string, else `false`.
 *
 * @example
 * isString('abc') // => true
 * isString(1)     // => false
 */
export const isString = (value: unknown): value is string => {
  return typeof value === "string";
};
