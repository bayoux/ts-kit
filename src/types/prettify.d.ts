/**
 * Expands an intersection type into a single readable object type.
 * Extremely useful for debugging complex mapped/conditional types.
 *
 * @example
 * type A = { a: 1 } & { b: 2 }
 * type B = Prettify<A> // { a: 1; b: 2 }
 */
export type Prettify<T> = {
  [K in keyof T]: T[K];
} & {};
