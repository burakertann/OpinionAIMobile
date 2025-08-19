// src/navigation/stacks/ChatStack.tsx
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ChatScreen from '../screens/ChatScreen'; // refactored version
// ileride: ChatClean, ChatInfo, ShareModal vs. eklenecek

type ChatParamList = {
  ChatHome: undefined;
  // ChatClean?: { from?: string };
  // ChatInfo?: undefined;
};

const Stack = createNativeStackNavigator<ChatParamList>();

export default function ChatStack() {
  return (
    <Stack.Navigator initialRouteName="ChatHome" screenOptions={{ headerShown: false }}>
      <Stack.Screen name="ChatHome" component={ChatScreen} />
    </Stack.Navigator>
  );
}
