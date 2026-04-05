/**
 * Makes all properties of `T` nullable (adds `null` to each value type).
 *
 * @example
 * type A = Nullable<{ a: number; b: string }> // { a: number | null; b: string | null }
 */
export type Nullable<T> = { [P in keyof T]: T[P] | null };

/**
 * Adds `null` to type `T`.
 *
 * @example
 * type A = MaybeNull<string> // string | null
 */
export type MaybeNull<T> = T | null;

/**
 * Adds `undefined` to type `T`.
 *
 * @example
 * type A = Maybe<string> // string | undefined
 */
export type Maybe<T> = T | undefined;
