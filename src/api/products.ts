import { supabase } from './supabase';
import { compressImage } from '@/utils/imageCompression';
import { setCache, getCache } from '@/utils/offlineCache';
import type { Product, ProductImage, SearchFilters } from '@/types';

const PRODUCTS_CACHE_KEY = 'products';
const PRODUCT_CACHE_KEY = 'product';

export const getProducts = async (filters?: SearchFilters, page = 0, limit = 20) => {
  const cacheKey = `${PRODUCTS_CACHE_KEY}_${JSON.stringify(filters)}_${page}`;

  // Try cache first for offline support
  if (page === 0) {
    const cached = await getCache<Product[]>(cacheKey);
    if (cached) return { data: cached, error: null };
  }

  let query = supabase
    .from('products')
    .select('*, seller:profiles(*), category:categories(*), images:product_images(*)')
    .eq('status', 'active')
    .order('created_at', { ascending: false })
    .range(page * limit, (page + 1) * limit - 1);

  if (filters?.category_id) {
    query = query.eq('category_id', filters.category_id);
  }
  if (filters?.min_price !== undefined) {
    query = query.gte('price', filters.min_price);
  }
  if (filters?.max_price !== undefined) {
    query = query.lte('price', filters.max_price);
  }
  if (filters?.condition) {
    query = query.eq('condition', filters.condition);
  }
  if (filters?.city) {
    query = query.eq('city', filters.city);
  }
  if (filters?.query) {
    query = query.or(`title.ilike.%${filters.query}%,description.ilike.%${filters.query}%`);
  }

  const { data, error } = await query;

  if (!error && data && page === 0) {
    await setCache(cacheKey, data);
  }

  return { data: data as Product[] | null, error };
};

export const getNearbyProducts = async (lat: number, lng: number, radiusKm = 50) => {
  const { data, error } = await supabase
    .rpc('nearby_products', { user_lat: lat, user_lng: lng, radius_km: radiusKm });

  if (error || !data) return { data: null, error };

  // Get full product details for nearby IDs
  const productIds = data.map((d: any) => d.id);
  const { data: products, error: productsError } = await supabase
    .from('products')
    .select('*, seller:profiles(*), category:categories(*), images:product_images(*)')
    .in('id', productIds)
    .eq('status', 'active');

  return { data: products as Product[] | null, error: productsError };
};

export const getProductById = async (id: string) => {
  const cacheKey = `${PRODUCT_CACHE_KEY}_${id}`;
  const cached = await getCache<Product>(cacheKey);
  if (cached) return { data: cached, error: null };

  const { data, error } = await supabase
    .from('products')
    .select('*, seller:profiles(*), category:categories(*), images:product_images(*)')
    .eq('id', id)
    .single();

  if (!error && data) {
    await setCache(cacheKey, data);
    await supabase.rpc('increment_product_view', { product_id: id });
  }

  return { data: data as Product | null, error };
};

export const getMyListings = async (status?: string) => {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { data: null, error: new Error('Not authenticated') };

  let query = supabase
    .from('products')
    .select('*, category:categories(*), images:product_images(*)')
    .eq('seller_id', user.id)
    .order('created_at', { ascending: false });

  if (status) {
    query = query.eq('status', status);
  }

  const { data, error } = await query;
  return { data: data as Product[] | null, error };
};

export const createProduct = async (product: Partial<Product>, imageUris: string[]) => {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { data: null, error: new Error('Not authenticated') };

  const { data: newProduct, error } = await supabase
    .from('products')
    .insert({ ...product, seller_id: user.id })
    .select()
    .single();

  if (error || !newProduct) return { data: null, error };

  // Compress and upload images
  const imageRecords: { product_id: string; url: string; sort_order: number }[] = [];

  for (let i = 0; i < imageUris.length; i++) {
    try {
      const compressedUri = await compressImage(imageUris[i]);
      const fileName = `${newProduct.id}-${Date.now()}-${i}.jpg`;
      const response = await fetch(compressedUri);
      const blob = await response.blob();

      const { data: uploadData, error: uploadError } = await supabase.storage
        .from('products')
        .upload(fileName, blob, { contentType: 'image/jpeg' });

      if (!uploadError && uploadData) {
        const { data: { publicUrl } } = supabase.storage.from('products').getPublicUrl(fileName);
        imageRecords.push({ product_id: newProduct.id, url: publicUrl, sort_order: i });
      }
    } catch (err) {
      console.error('Image upload error:', err);
    }
  }

  if (imageRecords.length > 0) {
    await supabase.from('product_images').insert(imageRecords);
  }

  // Invalidate cache
  await setCache(`${PRODUCT_CACHE_KEY}_${newProduct.id}`, null);

  return { data: newProduct as Product, error: null };
};

export const updateProduct = async (id: string, updates: Partial<Product>) => {
  const { data, error } = await supabase
    .from('products')
    .update(updates)
    .eq('id', id)
    .select()
    .single();

  if (!error && data) {
    await setCache(`${PRODUCT_CACHE_KEY}_${id}`, data);
  }

  return { data: data as Product | null, error };
};

export const deleteProduct = async (id: string) => {
  const { error } = await supabase.from('products').delete().eq('id', id);
  if (!error) {
    await setCache(`${PRODUCT_CACHE_KEY}_${id}`, null);
  }
  return { error };
};

export const markProductAsSold = async (id: string) => {
  return updateProduct(id, { status: 'sold' });
};

export const renewProduct = async (id: string) => {
  const expiresAt = new Date();
  expiresAt.setDate(expiresAt.getDate() + 30);
  return updateProduct(id, { status: 'active', expires_at: expiresAt.toISOString() });
};
