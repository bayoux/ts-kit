/**
 * Checks if `value` is a finite number.
 *
 * Note: Returns `false` for `NaN` and `Infinity` unlike the native `typeof`.
 *
 * @param value - The value to check.
 * @returns Returns `true` if `value` is a finite number, else `false`.
 *
 * @example
 * isNumber(42)       // => true
 * isNumber(NaN)      // => false
 * isNumber(Infinity) // => false
 */
export const isNumber = (value: unknown): value is number => {
  return typeof value === "number" && Number.isFinite(value);
};
