// App.tsx
import React,{ useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import RootNavigator from './src/navigation/RootNavigator';
import {
  setBaseScreenSize,
} from '@raahimkhan23/react-native-responsive-utils';

// Removed unused imports: TestScreen, WelcomeScreen
import { ConversationsProvider } from './src/chat/ConversationsContext'; 

export default function App() {
  useEffect(() => {
    setBaseScreenSize(428, 926);
  }, []);
  return (
    <ConversationsProvider>
      <NavigationContainer>
        <RootNavigator>
        </RootNavigator>
      </NavigationContainer>
    </ConversationsProvider>

  );
}