/**
 * Makes all properties of `T` readonly (one level deep).
 *
 * @example
 * type A = Readonly<{ a: number; b: string }> // { readonly a: number; readonly b: string }
 */
export type Readonly<T> = {
  readonly [P in keyof T]: T[P];
};

/**
 * Recursively makes all properties of `T` readonly (deep).
 *
 * @example
 * type A = DeepReadonly<{ a: { b: number } }> // { readonly a: { readonly b: number } }
 */
export type DeepReadonly<T> = {
  readonly [P in keyof T]: T[P] extends object ? DeepReadonly<T[P]> : T[P];
};
