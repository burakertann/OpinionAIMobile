// src/navigation/stacks/CasesStack.tsx
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import CasesScreen from '../screens/CasesScreen/CasesScreen';

type CasesParamList = { Cases: undefined };

const Stack = createNativeStackNavigator<CasesParamList>();

export default function CasesStack() {
  return (
    <Stack.Navigator initialRouteName="Cases" screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Cases" component={CasesScreen} />
    </Stack.Navigator>
  );
}
