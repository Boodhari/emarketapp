import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS } from '@/utils/constants';
import type { Message } from '@/types';

interface ChatBubbleProps {
  message: Message;
  isMe: boolean;
}

export const ChatBubble: React.FC<ChatBubbleProps> = ({ message, isMe }) => {
  return (
    <View style={[styles.container, isMe ? styles.meContainer : styles.themContainer]}>
      <View style={[styles.bubble, isMe ? styles.meBubble : styles.themBubble]}>
        <Text style={[styles.text, isMe ? styles.meText : styles.themText]}>{message.body}</Text>
      </View>
      <Text style={styles.time}>
        {new Date(message.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        {isMe && (
          <Text style={styles.readStatus}>
            {' '}{message.read_at ? '✓✓' : '✓'}
          </Text>
        )}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    maxWidth: '80%',
    marginVertical: 4,
  },
  meContainer: {
    alignSelf: 'flex-end',
    alignItems: 'flex-end',
  },
  themContainer: {
    alignSelf: 'flex-start',
    alignItems: 'flex-start',
  },
  bubble: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 18,
  },
  meBubble: {
    backgroundColor: COLORS.primary,
    borderBottomRightRadius: 4,
  },
  themBubble: {
    backgroundColor: COLORS.border,
    borderBottomLeftRadius: 4,
  },
  text: {
    fontSize: 15,
    lineHeight: 20,
  },
  meText: {
    color: '#fff',
  },
  themText: {
    color: COLORS.text,
  },
  time: {
    fontSize: 11,
    color: COLORS.textLight,
    marginTop: 2,
    marginHorizontal: 4,
  },
  readStatus: {
    color: COLORS.primary,
    fontSize: 11,
  },
});
