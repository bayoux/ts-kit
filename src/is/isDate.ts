/**
 * Checks if `value` is a valid Date object.
 *
 * @param value - The value to check.
 * @returns Returns `true` if `value` is a valid date, else `false`.
 *
 * @example
 * isDate(new Date())    // => true
 * isDate('2026-01-01')  // => false
 * isDate(new Date('x')) // => false (invalid date)
 */
export const isDate = (value: unknown): value is Date => {
  return value instanceof Date && !Number.isNaN(value.getTime());
};
