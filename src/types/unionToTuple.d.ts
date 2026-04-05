/**
 * Converts a union type to a tuple.
 * Order is not guaranteed — depends on TypeScript's internal union ordering.
 *
 * @example
 * type A = UnionToTuple<'a' | 'b' | 'c'> // ['a', 'b', 'c'] (order may vary)
 */
type UnionToIntersection<U> = (
  U extends unknown ? (x: U) => void : never
) extends (x: infer I) => void
  ? I
  : never;

type LastOf<T> =
  UnionToIntersection<T extends unknown ? () => T : never> extends () => infer R
    ? R
    : never;

export type UnionToTuple<
  T,
  L = LastOf<T>,
  N = [T] extends [never] ? true : false,
> = N extends true ? [] : [...UnionToTuple<Exclude<T, L>>, L];
