/**
 * Flattens one level of array type.
 *
 * @example
 * type A = Flatten<[1, 2, [3, 4], [5]]> // [1, 2, 3, 4, 5]
 */
export type Flatten<T extends unknown[]> = T extends [infer Head, ...infer Tail]
  ? Head extends unknown[]
    ? [...Head, ...Flatten<Tail>]
    : [Head, ...Flatten<Tail>]
  : [];
