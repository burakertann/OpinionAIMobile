import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ChatMessage } from '../chat/chat.types';

type Props = { msg: ChatMessage };

export default function MessageItem({ msg }: Props) {
  const isUser = msg.role === 'user';
  return (
    <View style={[styles.row, isUser ? styles.right : styles.left]}>
      <View style={[styles.bubble, isUser ? styles.user : styles.assistant]}>
        <Text style={[styles.text, isUser && styles.textUser]}>{msg.content}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    width: '100%',
    paddingHorizontal: 12,
    marginVertical: 4,
    flexDirection: 'row',
  },
  left: { justifyContent: 'flex-start' },
  right: { justifyContent: 'flex-end' },
  bubble: {
    maxWidth: '80%',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 16,
    zIndex:1,
  },
  assistant: {
    backgroundColor: '#F2F2F7',
    borderTopLeftRadius: 4,
    zIndex:1,
  },
  user: {
    backgroundColor: '#68108A', // marka renginle değiştir
    borderTopRightRadius: 4,
    zIndex:1,
  },
  text: {
    fontSize: 16,
    lineHeight: 22,
    color: '#111',
    zIndex:1,
  },
  textUser: {
    color: 'white',
    zIndex:1,
  },
});
