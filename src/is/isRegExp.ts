/**
 * Checks if `value` is a RegExp object.
 *
 * @param value - The value to check.
 * @returns Returns `true` if `value` is a regexp, else `false`.
 *
 * @example
 * isRegExp(/abc/) // => true
 * isRegExp('abc') // => false
 */
export const isRegExp = (value: unknown): value is RegExp => {
  return value instanceof RegExp;
};
