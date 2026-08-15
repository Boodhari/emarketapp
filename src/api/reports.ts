import { supabase } from './supabase';
import type { Report } from '@/types';

export const createReport = async (targetType: 'product' | 'user', targetId: string, reason: string, details?: string) => {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { data: null, error: new Error('Not authenticated') };

  const { data, error } = await supabase
    .from('reports')
    .insert({ reporter_id: user.id, target_type: targetType, target_id: targetId, reason, details })
    .select()
    .single();

  return { data: data as Report | null, error };
};
