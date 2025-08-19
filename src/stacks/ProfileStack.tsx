// src/navigation/stacks/ProfileStack.tsx
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ProfileScreen from '../screens/ProfileScreen';
import SettingsTabs from '../screens/tabscreens/SettingTabs';

type ProfileParamList = {
    SettingsTabs: { initialTab?: 'account' | 'notifications' | 'privacy' | 'about' } | undefined;
};

const Stack = createNativeStackNavigator<ProfileParamList>();

export default function ProfileStack() {
  return (
    <Stack.Navigator initialRouteName = "SettingsTabs" screenOptions={{ headerShown: false }}>
      <Stack.Screen name="SettingsTabs" component={SettingsTabs} />
    </Stack.Navigator>
  );
}
