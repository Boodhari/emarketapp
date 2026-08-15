import { useCallback, useEffect, useRef } from 'react';
import { getConversations, getMessages, sendMessage, markMessagesAsRead, subscribeToMessages, subscribeToConversations } from '@/api/chat';
import { useChatStore } from '@/store/useChatStore';
import { useAuthStore } from '@/store/useAuthStore';
import type { Message } from '@/types';

export const useChat = () => {
  const { user } = useAuthStore();
  const { setConversations, setCurrentMessages, appendMessage, currentConversation } = useChatStore();
  const subscriptionRef = useRef<any>(null);

  const fetchConversations = useCallback(async () => {
    const { data, error } = await getConversations();
    if (!error && data) {
      setConversations(data);
    }
  }, []);

  const fetchMessages = useCallback(async (conversationId: string) => {
    const { data, error } = await getMessages(conversationId);
    if (!error && data) {
      setCurrentMessages(data);
      await markMessagesAsRead(conversationId);
    }
  }, []);

  const sendChatMessage = useCallback(async (conversationId: string, body: string) => {
    const { data, error } = await sendMessage(conversationId, body);
    if (!error && data) {
      appendMessage(data);
    }
    return { data, error };
  }, []);

  const subscribeToChat = useCallback((conversationId: string) => {
    if (subscriptionRef.current) {
      subscriptionRef.current.unsubscribe();
    }

    subscriptionRef.current = subscribeToMessages(conversationId, (message: Message) => {
      appendMessage(message);
    });

    return () => {
      if (subscriptionRef.current) {
        subscriptionRef.current.unsubscribe();
      }
    };
  }, []);

  useEffect(() => {
    if (!user?.id) return;

    const sub = subscribeToConversations(user.id, () => {
      fetchConversations();
    });

    return () => {
      sub.unsubscribe();
    };
  }, [user?.id]);

  return {
    fetchConversations,
    fetchMessages,
    sendChatMessage,
    subscribeToChat,
  };
};
