import { create } from 'zustand';
import type { Product, SearchFilters } from '@/types';

interface ProductState {
  products: Product[];
  myListings: Product[];
  favorites: Product[];
  selectedProduct: Product | null;
  filters: SearchFilters;
  isLoading: boolean;
  hasMore: boolean;
  page: number;
  setProducts: (products: Product[]) => void;
  appendProducts: (products: Product[]) => void;
  setMyListings: (listings: Product[]) => void;
  setFavorites: (favorites: Product[]) => void;
  setSelectedProduct: (product: Product | null) => void;
  setFilters: (filters: SearchFilters) => void;
  setLoading: (loading: boolean) => void;
  setHasMore: (hasMore: boolean) => void;
  setPage: (page: number) => void;
  updateProductInList: (product: Product) => void;
  removeProductFromList: (productId: string) => void;
}

export const useProductStore = create<ProductState>((set) => ({
  products: [],
  myListings: [],
  favorites: [],
  selectedProduct: null,
  filters: {},
  isLoading: false,
  hasMore: true,
  page: 0,
  setProducts: (products) => set({ products }),
  appendProducts: (products) => set((state) => ({ products: [...state.products, ...products] })),
  setMyListings: (myListings) => set({ myListings }),
  setFavorites: (favorites) => set({ favorites }),
  setSelectedProduct: (selectedProduct) => set({ selectedProduct }),
  setFilters: (filters) => set({ filters }),
  setLoading: (isLoading) => set({ isLoading }),
  setHasMore: (hasMore) => set({ hasMore }),
  setPage: (page) => set({ page }),
  updateProductInList: (product) =>
    set((state) => ({
      products: state.products.map((p) => (p.id === product.id ? product : p)),
      myListings: state.myListings.map((p) => (p.id === product.id ? product : p)),
    })),
  removeProductFromList: (productId) =>
    set((state) => ({
      products: state.products.filter((p) => p.id !== productId),
      myListings: state.myListings.filter((p) => p.id !== productId),
      favorites: state.favorites.filter((p) => p.id !== productId),
    })),
}));
