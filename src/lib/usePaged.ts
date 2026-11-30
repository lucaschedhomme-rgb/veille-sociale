import { useCallback, useEffect, useRef, useState } from 'react';
import type { Decision, Page } from '../api/types';

/** Chargement paginé générique ; `load` change quand les filtres changent. */
export function usePaged(load: ((page: number) => Promise<Page<Decision>>) | null) {
  const [data, setData] = useState<Decision[]>([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [total, setTotal] = useState(0);
  const page = useRef(0);
  const hasMore = useRef(true);
  const reqId = useRef(0);

  const run = useCallback(
    async (reset: boolean) => {
      if (!load) return;
      const id = ++reqId.current;
      if (reset) {
        page.current = 0;
        hasMore.current = true;
      }
      setLoading(true);
      setError(null);
      try {
        const res = await load(page.current);
        if (id !== reqId.current) return;
        setData((prev) => {
          const base = reset ? [] : prev;
          const ids = new Set(base.map((d) => d.id));
          return [...base, ...res.results.filter((d) => !ids.has(d.id))];
        });
        setTotal(res.total);
        hasMore.current = res.hasMore;
        page.current += 1;
      } catch (e) {
        if (id !== reqId.current) return;
        setError(e instanceof Error ? e.message : 'Erreur inconnue.');
      } finally {
        if (id === reqId.current) {
          setLoading(false);
          setRefreshing(false);
        }
      }
    },
    [load],
  );

  useEffect(() => {
    setData([]);
    if (load) run(true);
  }, [load, run]);

  return {
    data,
    total,
    loading,
    refreshing,
    error,
    refresh: () => {
      setRefreshing(true);
      run(true);
    },
    loadMore: () => {
      if (!loading && hasMore.current && data.length > 0) run(false);
    },
  };
}
