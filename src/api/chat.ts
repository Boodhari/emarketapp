import { supabase } from './supabase';
import type { Conversation, Message } from '@/types';

export const getConversations = async () => {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { data: null, error: new Error('Not authenticated') };

  const { data, error } = await supabase
    .from('conversations')
    .select(`
      *,
      product:products(*, images:product_images(*)),
      buyer:profiles!buyer_id(*),
      seller:profiles!seller_id(*),
      last_message:messages(body, created_at, read_at, sender_id)
    `)
    .or(`buyer_id.eq.${user.id},seller_id.eq.${user.id}`)
    .order('last_message_at', { ascending: false });

  return { data: data as Conversation[] | null, error };
};

export const getOrCreateConversation = async (productId: string, sellerId: string) => {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { data: null, error: new Error('Not authenticated') };

  // Check if conversation exists
  const { data: existing } = await supabase
    .from('conversations')
    .select('*')
    .eq('product_id', productId)
    .eq('buyer_id', user.id)
    .single();

  if (existing) return { data: existing as Conversation, error: null };

  // Create new conversation
  const { data, error } = await supabase
    .from('conversations')
    .insert({ product_id: productId, buyer_id: user.id, seller_id })
    .select()
    .single();

  return { data: data as Conversation | null, error };
};

export const getMessages = async (conversationId: string) => {
  const { data, error } = await supabase
    .from('messages')
    .select('*, sender:profiles(*)')
    .eq('conversation_id', conversationId)
    .order('created_at', { ascending: true });

  return { data: data as Message[] | null, error };
};

export const sendMessage = async (conversationId: string, body: string) => {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { data: null, error: new Error('Not authenticated') };

  const { data, error } = await supabase
    .from('messages')
    .insert({ conversation_id: conversationId, sender_id: user.id, body })
    .select('*, sender:profiles(*)')
    .single();

  return { data: data as Message | null, error };
};

export const markMessagesAsRead = async (conversationId: string) => {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: null };

  const { error } = await supabase
    .from('messages')
    .update({ read_at: new Date().toISOString() })
    .eq('conversation_id', conversationId)
    .neq('sender_id', user.id)
    .is('read_at', null);

  return { error };
};

export const subscribeToMessages = (conversationId: string, callback: (message: Message) => void) => {
  return supabase
    .channel(`messages:${conversationId}`)
    .on(
      'postgres_changes',
      { event: 'INSERT', schema: 'public', table: 'messages', filter: `conversation_id=eq.${conversationId}` },
      (payload) => {
        callback(payload.new as Message);
      }
    )
    .subscribe();
};

export const subscribeToConversations = (userId: string, callback: () => void) => {
  return supabase
    .channel('conversations')
    .on(
      'postgres_changes',
      { event: '*', schema: 'public', table: 'conversations', filter: `buyer_id=eq.${userId}` },
      callback
    )
    .on(
      'postgres_changes',
      { event: '*', schema: 'public', table: 'conversations', filter: `seller_id=eq.${userId}` },
      callback
    )
    .subscribe();
};
