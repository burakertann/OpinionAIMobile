// ChatScreen.tsx - Refactored and optimized
import React, { useRef, useEffect } from 'react';
import { View, TouchableWithoutFeedback, Keyboard, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs';
import { useRoute } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import ScreenWrapper from '../components/common/ScreenWrapper';
import MessageList, { MessageListHandle } from '../chat/MessageList';
import ChatTopBar from '../components/ChatTopBar';
import ChatHistoryDrawer from '../components/drawer/ChatHistoryDrawer';
import ComposerBar from './ChatScreen/ComposerBar';

// Hooks
import { useChatState } from '../hooks/useChatState';
import { useChatActions } from '../hooks/useChatActions';
import { useUnifiedScale } from '../utils/useUnifiedScale';

// Assets
import ChatScreenLogo from '../assets/svgs/chat_screen_logo.svg'
import burgerIcon from '../assets/svgs/burger_icon.svg';
import ChatBubble from '../assets/svgs/chat_bubble_purple.svg';
import Uyari from '../assets/svgs/uyarı.svg';
import PurpleMic from '../assets/svgs/purple_mic.svg';
import Chip from '../components/Chip';
import ListeningBar from '../components/common/ListeningBar';
import { colors } from '../theme/tokens';

export default function ChatScreen() {
  const TAB_H = useBottomTabBarHeight(); 
  const listRef = useRef<MessageListHandle>(null);
  const route = useRoute<any>();
  const insets = useSafeAreaInsets();
  const { s, vs } = useUnifiedScale();

  // Custom hooks for state management
  const chatState = useChatState();
  const chatActions = useChatActions({
    input: chatState.input,
    setInput: chatState.setInput,
    activeConvId: chatState.activeConvId,
    addMessage: chatState.addMessage,
    setIsGenerating: chatState.setIsGenerating,
    setMode: chatState.setMode,
    ctrl: chatState.ctrl,
  });

  // Handle route navigation
  useEffect(() => {
    const id = route?.params?.openConvId;
    if (id) {
      chatState.setActiveConvId(id);
      requestAnimationFrame(() => listRef.current?.scrollToBottom(true));
    }
  }, [route?.params?.openConvId, chatState.setActiveConvId]);

  // Handle popup logic
  useEffect(() => {
    chatState.initialAssistantCountRef.current = chatState.activeMessages
      .filter(m => m.role === 'assistant').length;
    chatState.hasPopupShownRef.current = false;
  }, [chatState.activeConvId, chatState.activeMessages]);

  useEffect(() => {
    const current = chatState.activeMessages.filter(m => m.role === 'assistant').length;
    const gained = current - chatState.initialAssistantCountRef.current;
    
    if (gained >= 3 && !chatState.hasPopupShownRef.current) {
      chatState.hasPopupShownRef.current = true;
      chatState.setShowPopup(true);
    }
  }, [chatState.activeMessages, chatState.setShowPopup]);

  // Auto scroll to bottom
  useEffect(() => {
    if (chatState.activeMessages.length === 0) return;
    if (chatState.isAtBottom) {
      requestAnimationFrame(() => listRef.current?.scrollToBottom(true));
    }
  }, [chatState.activeMessages.length, chatState.isAtBottom]);

  const handleDrawerOpen = () => {
    console.log("Burger basıldı ✅");
    chatState.setDrawerOpen(true);
  };

  return (
    <ScreenWrapper bgColor="#FFFFFF">
      <View style={{ flex: 1 }}>
        <ChatTopBar 
          title="Chat Opinion" 
          LeftIcon={burgerIcon} 
          RightIcon={ChatBubble}
          onRightPress={chatState.startNewConversation}
          onLeftPress={handleDrawerOpen}
        />
        
        {/* İçerik alanı: alt barda çakışmaması için paddingBottom */}
        <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
          <View style={{ flex: 1, position: 'relative' }}>
            <KeyboardAvoidingView
              style={{ flex: 1 }}
              behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
              keyboardVerticalOffset={Platform.OS === 'ios' ? TAB_H : 0}
              enabled
            >
              {chatState.mode === 'chat' ? (
                <>
                  <View style={{ flex: 1, backgroundColor: 'transparent', zIndex: 1 }}>
                    <MessageList
                      key={chatState.activeConvId}
                      ref={listRef}
                      messages={chatState.activeMessages}
                      onAtBottomChange={chatState.setIsAtBottom}
                    />
                  </View>
                  <ComposerBar
                    disabled={false}
                    value={chatState.input}
                    onChangeText={chatState.setInput}
                    onSend={chatActions.handleSend}
                    containerStyle={{ paddingBottom: vs(10) }}
                    onHeightChange={chatState.setInputBarHeight}
                    onMicPress={chatActions.onMicPress}
                  />
                  <Uyari style={{ marginBottom: vs(40) }} />
                </>
              ) : (
                <ListeningMock
                  onCancel={chatActions.onListenCancel}
                  onFinish={chatActions.onListenFinish}
                />
              )}
            </KeyboardAvoidingView>
            
            {chatState.mode === 'chat' && (
              <ChatScreenLogo
                pointerEvents="none"
                width={s(340)}
                height={vs(255)}
                style={{ 
                  position: 'absolute', 
                  bottom: TAB_H + vs(200), 
                  alignSelf: 'center', 
                  zIndex: 0 
                }}
              />
            )}
          </View>
        </TouchableWithoutFeedback>
      </View>

      <ChatHistoryDrawer
        visible={chatState.drawerOpen}
        onClose={() => chatState.setDrawerOpen(false)}
        items={chatState.conversationList}
        onSelect={(id) => {
          chatState.setActiveConvId(id);
          chatState.setDrawerOpen(false);
        }}
      />
    </ScreenWrapper>
  );
}



// Listening Mock Component  
function ListeningMock({ onCancel, onFinish }: { onCancel: () => void; onFinish: () => void }) {
  const { s, vs } = useUnifiedScale();
  
  return (
    <View style={{ 
      ...StyleSheet.absoluteFillObject, 
      backgroundColor: 'rgba(255,255,255,0.96)', 
      alignItems: 'center', 
      justifyContent: 'center', 
      marginTop: vs(30) 
    }}>
      <View style={{ 
        width: s(300), 
        height: s(300), 
        borderRadius: s(150), 
        borderWidth: 3, 
        borderColor: colors.brand, 
        alignItems: 'center', 
        justifyContent: 'center', 
        opacity: 1, 
        marginBottom: vs(20) 
      }}>
        <View style={{ 
          width: s(200), 
          height: s(200), 
          borderRadius: s(100), 
          borderWidth: 3, 
          borderColor: colors.brand, 
          alignItems: 'center', 
          justifyContent: 'center', 
          opacity: 0.6 
        }}>
          <View style={{ 
            width: s(100), 
            height: s(100), 
            borderRadius: s(50), 
            borderWidth: 3, 
            borderColor: colors.brand, 
            alignItems: 'center', 
            justifyContent: 'center', 
            opacity: 0.2 
          }}>
            <PurpleMic width={s(120)} height={vs(90)} />
          </View>
        </View>
      </View>
      <View style={{ 
        marginBottom: vs(20), 
        width: '100%', 
        height: '20%', 
        alignItems: 'center', 
        justifyContent: 'center', 
        flexDirection: 'row', 
        gap: s(10) 
      }}>
        <Chip
          label='Tavsiye Al'
          style={{ backgroundColor: colors.brand }}
          textStyle={{ color: colors.white }}
        />
        <Chip
          label='Özetle'
          style={{ backgroundColor: colors.brand }}
          textStyle={{ color: colors.white }}
        />
      </View>
      <ListeningBar onPlusPress={onCancel} />
      <Uyari style={{ marginTop: vs(13) }} />
    </View>
  );
}


