/**
 * Checks if `value` is empty.
 * Returns `true` for empty strings, arrays, plain objects, Maps, Sets,
 * and nullish values.
 *
 * @param value - The value to check.
 * @returns Returns `true` if `value` is empty, else `false`.
 *
 * @example
 * isEmpty('')        // => true
 * isEmpty([])        // => true
 * isEmpty({})        // => true
 * isEmpty(new Set()) // => true
 * isEmpty([1, 2])    // => false
 */
export const isEmpty = (value: unknown): boolean => {
  if (value === null || value === undefined) return true;
  if (typeof value === "string" || Array.isArray(value))
    return value.length === 0;
  if (value instanceof Map || value instanceof Set) return value.size === 0;
  if (typeof value === "object") return Object.keys(value).length === 0;
  return false;
};
