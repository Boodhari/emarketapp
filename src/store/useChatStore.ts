import { create } from 'zustand';
import type { Conversation, Message } from '@/types';

interface ChatState {
  conversations: Conversation[];
  currentMessages: Message[];
  currentConversation: Conversation | null;
  isLoading: boolean;
  setConversations: (conversations: Conversation[]) => void;
  setCurrentMessages: (messages: Message[]) => void;
  appendMessage: (message: Message) => void;
  setCurrentConversation: (conversation: Conversation | null) => void;
  setLoading: (loading: boolean) => void;
  updateConversation: (conversation: Conversation) => void;
}

export const useChatStore = create<ChatState>((set) => ({
  conversations: [],
  currentMessages: [],
  currentConversation: null,
  isLoading: false,
  setConversations: (conversations) => set({ conversations }),
  setCurrentMessages: (currentMessages) => set({ currentMessages }),
  appendMessage: (message) =>
    set((state) => ({ currentMessages: [...state.currentMessages, message] })),
  setCurrentConversation: (currentConversation) => set({ currentConversation }),
  setLoading: (isLoading) => set({ isLoading }),
  updateConversation: (conversation) =>
    set((state) => ({
      conversations: state.conversations.map((c) =>
        c.id === conversation.id ? conversation : c
      ),
    })),
}));
