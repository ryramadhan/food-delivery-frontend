import { useState, useEffect, useCallback } from 'react';

export const useFetch = (fetchFn, deps = []) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const refetch = useCallback(async () => {
    try {
      setLoading(true);
      const result = await fetchFn();
      setData(result);
      setError(null);
    } catch (err) {
      const message =
        err?.message ||
        (typeof err === 'string' ? err : null) ||
        'Something went wrong';
      setError(message);
    } finally {
      setLoading(false);
    }
  }, [fetchFn]);

  useEffect(() => {
    let isMounted = true;

    const load = async () => {
      try {
        const result = await fetchFn();
        if (isMounted) setData(result);
      } catch (err) {
        const message =
          err?.message ||
          (typeof err === 'string' ? err : null) ||
          'Something went wrong';
        if (isMounted) setError(message);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    load();
    return () => {
      isMounted = false;
    };
  }, deps);

  return { data, loading, error, refetch };
};
