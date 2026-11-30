/**
 * Placeholder for feature services that have no HTTP adapter yet. Calling any
 * method returns a rejected promise (instead of throwing synchronously) so that
 * callers using `await`/`.catch` can show an error or empty state rather than
 * crashing the render. Methods that are synchronous in their contract can be
 * given a harmless fallback through `syncFallbacks`.
 */
export function unimplementedService<T = any>(
  name: string,
  syncFallbacks: Record<string, (...args: any[]) => unknown> = {},
): T {
  const handler: ProxyHandler<Record<string, unknown>> = {
    get(_target, prop) {
      if (typeof prop === 'symbol') return undefined;
      // Keep the proxy from looking like a thenable when awaited.
      if (prop === 'then') return undefined;
      const fallback = syncFallbacks[prop];
      if (fallback) return fallback;
      return (..._args: unknown[]) =>
        Promise.reject(new Error(`${name}.${String(prop)} is not implemented for the HTTP backend.`));
    },
  };
  return new Proxy({}, handler) as T;
}
