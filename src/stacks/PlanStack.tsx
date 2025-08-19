// src/navigation/stacks/PlanStack.tsx
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import PlanScreen from '../screens/PlanScreen';

type PlanParamList = { Plan: undefined };

const Stack = createNativeStackNavigator<PlanParamList>();

export default function PlanStack() {
  return (
    <Stack.Navigator initialRouteName="Plan" screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Plan" component={PlanScreen} />
    </Stack.Navigator>
  );
}
