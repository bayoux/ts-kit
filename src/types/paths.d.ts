/**
 * Generates all dot-notation paths of an object type.
 * Useful for typed `get(obj, path)` implementations.
 *
 * @example
 * type A = Paths<{ a: { b: { c: number }; d: string } }>
 * // 'a' | 'a.b' | 'a.b.c' | 'a.d'
 */
export type Paths<T, Depth extends number = 4> = [Depth] extends [0]
  ? never
  : T extends object
    ? {
        [K in keyof T & string]:
          | K
          | `${K}.${Paths<T[K], [-1, 0, 1, 2, 3, 4][Depth]> & string}`;
      }[keyof T & string]
    : never;

/**
 * Infers the value type at a given dot-notation path in object `T`.
 *
 * @example
 * type A = PathValue<{ a: { b: number } }, 'a.b'> // number
 */
export type PathValue<
  T,
  P extends string,
> = P extends `${infer K}.${infer Rest}`
  ? K extends keyof T
    ? PathValue<T[K], Rest>
    : never
  : P extends keyof T
    ? T[P]
    : never;
