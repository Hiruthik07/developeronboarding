import { useEffect, useState } from 'react';

/**
 * Hook to fetch data from API
 */
export function useFetch(fetchFn, dependencies = []) {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        const result = await fetchFn();
        setData(result);
        setError(null);
      } catch (err) {
        setError(err);
        setData(null);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, dependencies);

  return { data, error, loading };
}
