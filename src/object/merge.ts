/**
 * Shallowly merges multiple objects (last key wins).
 */
export function merge<T extends object>(...sources: Partial<T>[]): T {
  return Object.assign({} as T, ...sources);
}
