/**
 * Checks if `value` is `NaN`.
 *
 * @param value - The value to check.
 * @returns Returns `true` if `value` is `NaN`, else `false`.
 *
 * @example
 * isNaN(NaN)       // => true
 * isNaN(undefined) // => false
 */
export const isNaN = (value: unknown): boolean => {
  return Number.isNaN(value);
};
