/**
 * Checks if `value` is a boolean primitive.
 *
 * @param value - The value to check.
 * @returns Returns `true` if `value` is a boolean, else `false`.
 *
 * @example
 * isBoolean(false) // => true
 * isBoolean(null)  // => false
 */
export const isBoolean = (value: unknown): value is boolean => {
  return typeof value === "boolean";
};
