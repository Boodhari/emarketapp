import { supabase } from './supabase';
import type { Favorite, Product } from '@/types';

export const getFavorites = async () => {
  const { data, error } = await supabase
    .from('favorites')
    .select('*, product:products(*, seller:profiles(*), category:categories(*), images:product_images(*))')
    .order('created_at', { ascending: false });

  return { data: data as Favorite[] | null, error };
};

export const addFavorite = async (productId: string) => {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { data: null, error: new Error('Not authenticated') };

  const { data, error } = await supabase
    .from('favorites')
    .insert({ user_id: user.id, product_id: productId })
    .select()
    .single();

  return { data, error };
};

export const removeFavorite = async (productId: string) => {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: new Error('Not authenticated') };

  const { error } = await supabase
    .from('favorites')
    .delete()
    .eq('user_id', user.id)
    .eq('product_id', productId);

  return { error };
};

export const checkIsFavorite = async (productId: string) => {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { isFavorite: false, error: null };

  const { data, error } = await supabase
    .from('favorites')
    .select('*')
    .eq('user_id', user.id)
    .eq('product_id', productId)
    .single();

  return { isFavorite: !!data, error };
};
