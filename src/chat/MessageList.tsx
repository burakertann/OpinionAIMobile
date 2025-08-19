// src/components/chat/MessageList.tsx
import React, { forwardRef, useImperativeHandle, useRef } from 'react';
import { FlatList, View, StyleSheet, NativeSyntheticEvent, NativeScrollEvent } from 'react-native';
import MessageItem from './MessageItem';
import { ChatMessage } from '../chat/chat.types';

export type MessageListHandle = {
  scrollToBottom: (animated?: boolean) => void;
};

type Props = {
  messages: ChatMessage[]; // artan createdAt (en eski→en yeni)
  onAtBottomChange?: (isAtBottom: boolean) => void;
};

const THRESHOLD = 60; // px: buna yakınsa “altta” say

const MessageList = forwardRef<MessageListHandle, Props>(({ messages, onAtBottomChange }, ref) => {
  const listRef = useRef<FlatList<ChatMessage>>(null);
  const lastIsAtBottomRef = useRef<boolean>(true);

  useImperativeHandle(ref, () => ({
    scrollToBottom(animated = true) {
      listRef.current?.scrollToOffset({ offset: 0, animated }); // inverted: 0 = en alt
    },
  }));

  const handleScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const y = e.nativeEvent.contentOffset.y; // inverted
    const isAtBottom = y <= THRESHOLD;
    if (isAtBottom !== lastIsAtBottomRef.current) {
      lastIsAtBottomRef.current = isAtBottom;
      onAtBottomChange?.(isAtBottom);
    }
  };

  return (
    <View style={styles.container}>
      <FlatList
        ref={listRef}
        data={messages}
        inverted = {true}
        keyExtractor={(m) => m.id}
        renderItem={({ item }) => <MessageItem msg={item} />}
        initialNumToRender={12}
        maxToRenderPerBatch={6}
        windowSize={10}
        keyboardShouldPersistTaps="handled"
        scrollEnabled
        bounces
        onScroll={handleScroll}
        scrollEventThrottle={16}
        contentContainerStyle={styles.content}
        // iOS'ta render sırasında konum koruma (stream'e hazırlık)
        maintainVisibleContentPosition={{ minIndexForVisible: 1 }}
      />
    </View>
  );
});

export default MessageList;

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { paddingTop: 8 },
});
