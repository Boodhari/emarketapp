import { useCallback, useState } from 'react';
import { getProducts, getProductById, getMyListings } from '@/api/products';
import { useProductStore } from '@/store/useProductStore';
import type { Product, SearchFilters } from '@/types';

export const useProducts = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { setProducts, appendProducts, setMyListings, setPage, page, hasMore, setHasMore } = useProductStore();

  const fetchProducts = useCallback(async (filters?: SearchFilters, reset = false) => {
    setIsLoading(true);
    setError(null);
    try {
      const currentPage = reset ? 0 : page;
      const { data, error: apiError } = await getProducts(filters, currentPage);
      if (apiError) throw apiError;

      if (reset) {
        setProducts(data || []);
        setPage(1);
      } else {
        appendProducts(data || []);
        setPage(currentPage + 1);
      }

      setHasMore((data?.length || 0) === 20);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }, [page]);

  const fetchProduct = useCallback(async (id: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const { data, error: apiError } = await getProductById(id);
      if (apiError) throw apiError;
      return data;
    } catch (err: any) {
      setError(err.message);
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const fetchMyListings = useCallback(async (status?: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const { data, error: apiError } = await getMyListings(status);
      if (apiError) throw apiError;
      setMyListings(data || []);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  return { fetchProducts, fetchProduct, fetchMyListings, isLoading, error };
};
