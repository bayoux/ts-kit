/**
 * Merges two object types, with properties of `B` overriding `A`.
 *
 * @example
 * type A = MergeTypes<{ a: 1; b: 2 }, { b: 3; c: 4 }> // { a: 1; b: 3; c: 4 }
 */
export type MergeTypes<A, B> = Omit<A, keyof B> & B;

/**
 * Merges two object types and flattens the result for readability.
 *
 * @example
 * type A = Merge<{ a: 1; b: 2 }, { b: 3; c: 4 }> // { a: 1; b: 3; c: 4 }
 */
export type Merge<A, B> = {
  [K in keyof (A & B)]: K extends keyof B
    ? B[K]
    : K extends keyof A
      ? A[K]
      : never;
};
