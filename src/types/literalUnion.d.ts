/**
 * Allows autocomplete for literal types while still accepting `string`.
 * Solves the common problem where `string` kills autocomplete for string unions.
 *
 * @example
 * type Color = LiteralUnion<'red' | 'blue', string>
 * const c: Color = 'red'   // autocomplete works
 * const c2: Color = 'custom' // also valid
 */
export type LiteralUnion<T extends U, U = string> =
  | T
  | (U & Record<never, never>);
