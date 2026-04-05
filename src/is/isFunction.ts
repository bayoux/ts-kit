/**
 * Checks if `value` is a Function.
 *
 * @param value - The value to check.
 * @returns Returns `true` if `value` is a function, else `false`.
 *
 * @example
 * isFunction(class Any {}) // => true
 * isFunction(() => {})     // => true
 * isFunction(/abc/)        // => false
 */
// eslint-disable-next-line @typescript-eslint/no-unsafe-function-type
export const isFunction = (value: unknown): value is Function => {
  return typeof value === "function";
};
