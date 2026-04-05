/**
 * Makes all properties of `T` optional.
 *
 * @example
 * type A = Partial<{ a: 1; b: 2 }> // { a?: 1; b?: 2 }
 */
export type Partial<T> = {
  [P in keyof T]?: T[P];
};

/**
 * Recursively makes all properties of `T` optional (deep).
 *
 * @example
 * type A = DeepPartial<{ a: { b: number } }> // { a?: { b?: number } }
 */
export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};
