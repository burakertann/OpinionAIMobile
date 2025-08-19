import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AuthStack from './AuthStack';
import AppStack from './AppStack';
import SuccesScreen from '../screens/SuccesScreen';
type RootParamList = {
  Auth: undefined;
  App: undefined;
  Succes: { plan: 'plus' | 'pro' };
};

const Root = createNativeStackNavigator<RootParamList>();

export default function RootNavigator() {
  return (
    <Root.Navigator initialRouteName="Auth" screenOptions={{ headerShown: false }}>
      <Root.Screen name="Auth" component={AuthStack} />
      <Root.Screen name="App" component={AppStack} />
      <Root.Screen
        name="Succes"
        component={SuccesScreen}
        options={{ presentation: 'modal', headerShown: false }}
      />
    </Root.Navigator>
  );
}