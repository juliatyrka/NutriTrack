import { useState, useEffect, useCallback, useRef } from 'react';
import { localApi, offApi } from '../services/api';
import { useLog } from '../context/LogContext';
import { useAuth } from '../context/AuthContext';

const roundToOneDecimal = (val) => {
  if (val === undefined || val === null || Number.isNaN(Number(val))) return 0;
  return Math.round(Number(val) * 10) / 10;
};

export function useProductSearch(query) {
  const { customProducts } = useLog();
  const { user } = useAuth();

  const [results, setResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [networkError, setNetworkError] = useState(null);
  const [noResults, setNoResults] = useState(false);

  const retryCtrl = useRef(null);

  const fetchProducts = useCallback(
    async (searchTerm, signal) => {
      setIsLoading(true);
      setNetworkError(null);
      setNoResults(false);

      // Własne produkty: zatwierdzone widzą wszyscy, 'oczekuje' tylko autor
      const matchingCustom = customProducts
        .filter((p) => p.status !== 'oczekuje' || p.author === user?.email)
        .filter((p) => p.name.toLowerCase().includes(searchTerm.toLowerCase()))
        .map((p) => ({
          ...p,
          uniqueKey: `custom-${p.id}`,
        }));

      const [localRes, offRes] = await Promise.allSettled([
        localApi.get('/api/products', { params: { search: searchTerm }, signal }),
        offApi.get('/cgi/search.pl', {
          params: {
            search_terms: searchTerm,
            search_simple: 1,
            action: 'process',
            json: 1,
            page_size: 5,
          },
          signal,
        }),
      ]);

      if (signal?.aborted) return;

      const localProducts =
        localRes.status === 'fulfilled'
          ? localRes.value.data.map((p) => ({
              ...p,
              uniqueKey: `local-${p.id}`,
              source: 'local',
            }))
          : [];

      const offProducts =
        offRes.status === 'fulfilled'
          ? (offRes.value.data.products || [])
              .filter((p) => p.product_name)
              .map((p) => {
                const rawKcal = p.nutriments?.['energy-kcal_100g'];
                const hasKcal =
                  rawKcal !== undefined && rawKcal !== null && rawKcal !== '';

                return {
                  id: p.code,
                  uniqueKey: `off-${p.code}`,
                  name: p.product_name,
                  calories_100g: hasKcal ? Math.round(Number(rawKcal)) : null,
                  protein_100g: roundToOneDecimal(p.nutriments?.proteins_100g),
                  carbs_100g: roundToOneDecimal(p.nutriments?.carbohydrates_100g),
                  fat_100g: roundToOneDecimal(p.nutriments?.fat_100g),
                  source: 'openfoodfacts',
                };
              })
          : [];

      const combined = [...matchingCustom, ...localProducts, ...offProducts];
      setResults(combined);

      const bothFailed =
        localRes.status === 'rejected' && offRes.status === 'rejected';

      if (bothFailed && matchingCustom.length === 0) {
        setNetworkError('Błąd połączenia z serwerem i bazą produktów.');
      } else if (combined.length === 0) {
        setNoResults(true);
      }

      setIsLoading(false);
    },
    [customProducts, user?.email]
  );

  useEffect(() => {
    const trimmed = query.trim();
    if (trimmed.length < 2) {
      setResults([]);
      setNetworkError(null);
      setNoResults(false);
      setIsLoading(false);
      return;
    }

    const controller = new AbortController();
    const timer = setTimeout(() => {
      fetchProducts(trimmed, controller.signal);
    }, 300);

    return () => {
      clearTimeout(timer);
      controller.abort();
      setIsLoading(false);
    };
  }, [query, fetchProducts]);

  const retry = () => {
    retryCtrl.current?.abort();
    retryCtrl.current = new AbortController();
    const t = query.trim();
    if (t.length >= 2) {
      fetchProducts(t, retryCtrl.current.signal);
    }
  };

  return { results, setResults, isLoading, networkError, noResults, retry };
}