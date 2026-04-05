/**
 * Extracts the union of all value types of an object type `T`.
 *
 * @example
 * type A = ValueOf<{ a: 1; b: 'x'; c: true }> // 1 | 'x' | true
 */
export type ValueOf<T> = T[keyof T];
