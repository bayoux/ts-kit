/**
 * Debounces `fn` by `wait` ms. Supports leading/trailing edge.
 */
export function debounce<Args extends unknown[]>(
  fn: (...args: Args) => void,
  wait: number,
  options: { leading?: boolean; trailing?: boolean } = { trailing: true },
): ((...args: Args) => void) & { cancel(): void; flush(): void } {
  let timer: ReturnType<typeof setTimeout> | undefined;
  let lastArgs: Args | undefined;

  const invoke = () => {
    if (lastArgs) fn(...lastArgs);
    lastArgs = undefined;
  };

  const debounced = (...args: Args): void => {
    lastArgs = args;
    if (options.leading && !timer) invoke();
    clearTimeout(timer);
    timer = setTimeout(() => {
      timer = undefined;
      if (options.trailing !== false) invoke();
    }, wait);
  };

  debounced.cancel = () => {
    clearTimeout(timer);
    timer = undefined;
    lastArgs = undefined;
  };

  debounced.flush = () => {
    clearTimeout(timer);
    timer = undefined;
    invoke();
  };

  return debounced;
}
