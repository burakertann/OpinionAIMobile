// components/MessageBubble.tsx
import React from 'react';
import { View, Text } from 'react-native';

export default function MessageBubble({ role, content }: { role:'user'|'assistant'; content:string }) {
  const isUser = role === 'user';
  return (
    <View
      style={{
        alignSelf: isUser ? 'flex-end' : 'flex-start',
        maxWidth: '78%',
        paddingVertical: 10,
        paddingHorizontal: 12,
        borderRadius: 19,
        marginVertical: 6,
        backgroundColor: isUser ? '#5B138C' : '#FFFFFF',
        borderWidth: isUser ? 0 : 1,
        borderColor: '#E5E7EB',
        shadowOpacity: isUser ? 0 : 0.06,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 2 },
      }}
    >
      <Text style={{ color: isUser ? '#FFFFFF' : '#111827' }}>{content}</Text>
    </View>
  );
}
