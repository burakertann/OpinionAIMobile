import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import WelcomeScreen from '../screens/WelcomeScreen';
import SignUpScreen from '../screens/SignUpScreen';
import LoginScreen from '../screens/LoginScreen';
import PlanScreen from '../screens/PlanScreen';
import SuccesScreen from '../screens/SuccesScreen';

export type AuthParamList = {
  Welcome: undefined;
  SignUp: undefined;
  Login: undefined;
  Plan: undefined;
  SuccesScreen : { plan: 'plus' | 'pro' };
};

const Stack = createNativeStackNavigator<AuthParamList>();

export default function AuthStack() {
  return (
    <Stack.Navigator initialRouteName="Welcome" screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Welcome" component={WelcomeScreen} />
      <Stack.Screen name="SignUp" component={SignUpScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Plan" component={PlanScreen} />
      <Stack.Screen name="SuccesScreen" component={SuccesScreen} />
    </Stack.Navigator>
  );
}
