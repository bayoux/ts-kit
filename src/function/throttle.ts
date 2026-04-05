/**
 * Throttles `fn` to at most once per `limit` ms.
 */
export function throttle<Args extends unknown[]>(
  fn: (...args: Args) => void,
  limit: number,
): (...args: Args) => void {
  let last = 0;
  return (...args: Args): void => {
    const now = Date.now();
    if (now - last >= limit) {
      last = now;
      fn(...args);
    }
  };
}
