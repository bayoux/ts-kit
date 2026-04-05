/**
 * Checks if `value` is `undefined`.
 *
 * @param value - The value to check.
 * @returns Returns `true` if `value` is `undefined`, else `false`.
 *
 * @example
 * isUndefined(undefined) // => true
 * isUndefined(null)      // => false
 */
export const isUndefined = (value: unknown): value is undefined => {
  return value === undefined;
};
