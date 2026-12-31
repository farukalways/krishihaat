"use client";

import { useCallback, useState } from "react";

/** Wraps an async call (e.g. POST /orders) with loading and error state. */
export function useMutation<TArgs extends unknown[], TResult>(fn: (...args: TArgs) => Promise<TResult>) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const run = useCallback(
    async (...args: TArgs) => {
      setLoading(true);
      setError(null);
      try {
        return await fn(...args);
      } catch (e) {
        setError(e instanceof Error && e.message ? e.message : "Something went wrong. Please try again.");
        return undefined;
      } finally {
        setLoading(false);
      }
    },
    [fn],
  );

  return { run, loading, error, reset: () => setError(null) };
}
