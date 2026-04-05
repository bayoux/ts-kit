/**
 * Converts a tuple type to a union of its element types.
 *
 * @example
 * type A = TupleToUnion<[string, number, boolean]> // string | number | boolean
 */
export type TupleToUnion<T extends unknown[]> = T[number];
