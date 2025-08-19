import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AppTabs from './AppTabs';

const Stack = createNativeStackNavigator();
export default function AppStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Main" component={AppTabs} />
    </Stack.Navigator>
  );
}