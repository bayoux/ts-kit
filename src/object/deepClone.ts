/**
 * Deep-clones a value using the structuredClone algorithm.
 * Supports: plain objects, arrays, Map, Set, Date, TypedArrays, RegExp.
 */
export function deepClone<T>(value: T): T {
  return structuredClone(value);
}
