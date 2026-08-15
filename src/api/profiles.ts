import { supabase } from './supabase';
import type { Profile, Product, Review } from '@/types';

export const getProfile = async (userId: string) => {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single();

  return { data: data as Profile | null, error };
};

export const getSellerListings = async (sellerId: string) => {
  const { data, error } = await supabase
    .from('products')
    .select('*, category:categories(*), images:product_images(*)')
    .eq('seller_id', sellerId)
    .eq('status', 'active')
    .order('created_at', { ascending: false });

  return { data: data as Product[] | null, error };
};

export const getSellerReviews = async (sellerId: string) => {
  const { data, error } = await supabase
    .from('reviews')
    .select('*, reviewer:profiles(*)')
    .eq('seller_id', sellerId)
    .order('created_at', { ascending: false });

  return { data: data as Review[] | null, error };
};

export const getSellerRating = async (sellerId: string) => {
  const { data, error } = await supabase
    .from('reviews')
    .select('rating')
    .eq('seller_id', sellerId);

  if (error || !data || data.length === 0) return { rating: 0, count: 0, error };

  const avg = data.reduce((sum, r) => sum + r.rating, 0) / data.length;
  return { rating: Math.round(avg * 10) / 10, count: data.length, error: null };
};
