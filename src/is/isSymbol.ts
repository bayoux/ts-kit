/**
 * Checks if `value` is a Symbol.
 *
 * @param value - The value to check.
 * @returns Returns `true` if `value` is a symbol, else `false`.
 *
 * @example
 * isSymbol(Symbol('foo')) // => true
 * isSymbol('abc')         // => false
 */
export const isSymbol = (value: unknown): value is symbol => {
  return typeof value === "symbol";
};
