/**
 * Checks if `value` is a BigInt.
 *
 * @param value - The value to check.
 * @returns Returns `true` if `value` is a bigint, else `false`.
 *
 * @example
 * isBigInt(10n) // => true
 * isBigInt(10)  // => false
 */
export const isBigInt = (value: unknown): value is bigint => {
  return typeof value === "bigint";
};
