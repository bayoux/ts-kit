/**
 * Removes `readonly` from all properties of `T` (one level deep).
 *
 * @example
 * type A = Mutable<{ readonly a: number }> // { a: number }
 */
export type Mutable<T> = {
  -readonly [P in keyof T]: T[P];
};
