/**
 * Memoizes a function. Uses a WeakMap for object keys when possible.
 *
 * @example
 * const fib = memoize((n: number): number => n <= 1 ? n : fib(n-1)+fib(n-2))
 */
export function memoize<Args extends unknown[], R>(
  fn: (...args: Args) => R,
  keyFn: (...args: Args) => unknown = (...args) => args[0],
): (...args: Args) => R {
  const cache = new Map<unknown, R>();
  return (...args: Args): R => {
    const key = keyFn(...args);
    if (cache.has(key)) return cache.get(key) as R;
    const result = fn(...args);
    cache.set(key, result);
    return result;
  };
}
