// src/features/settings/SettingsTabs.tsx
import * as React from 'react';
import { View, StyleSheet, TextStyle, ViewStyle } from 'react-native';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import {colors , fontWeights} from '../../theme/tokens';
import { SafeAreaView } from 'react-native-safe-area-context';
import AccountScreen from './AccountScreen';
import NotificationsScreen from './NotificationsScreen';
import PrivacyScreen from './PrivacyScreen';
import AboutScreen from './AboutScreen';
import SettingsTabBar from './SettingsTabBar';
import ScreenWrapper from '../../components/common/ScreenWrapper';

type SettingsTabsParamList = {
  account: undefined;
  notifications: undefined;
  privacy: undefined;
  about: undefined;
};

const Tab = createMaterialTopTabNavigator<SettingsTabsParamList>();

export default function SettingsTabs() {
  return (
    <ScreenWrapper bgColor={colors.grayBg} >
        <Tab.Navigator
            initialRouteName="account"
            tabBar={(props) => <SettingsTabBar {...props} />}
            screenOptions={{
            // Üst menü: beyaz
            tabBarStyle: styles.tabBar,
            tabBarLabelStyle: styles.tabLabel,
            tabBarIndicatorStyle: styles.indicator,
            tabBarActiveTintColor: colors.white,
            tabBarInactiveTintColor: colors.grayBg,
            tabBarPressColor: "transparent",

            // Davranış
            lazy: true,
            lazyPreloadDistance: 1,
            swipeEnabled: true,
            }}
        >
            <Tab.Screen name="account" component={AccountScreen} options={{ title: 'Hesap' }} />
            <Tab.Screen name="notifications" component={NotificationsScreen} options={{ title: 'Bildirimler' }} />
            <Tab.Screen name="privacy" component={PrivacyScreen} options={{ title: 'Gizlilik' }} />
            <Tab.Screen name="about" component={AboutScreen} options={{ title: 'Hakkında' }} />
        </Tab.Navigator>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  // Alt içerik alanı: gri zemin (sceneContainerStyle yerine wrapper)
  container: { flex: 1, backgroundColor: colors.grayBg},

  tabBar: {
    backgroundColor: colors.grayBg,
    shadowOpacity: 10,   // iOS gölge
    borderBottomWidth: 1,
    borderBottomColor: '#000000ff',
  } as ViewStyle,

  tabLabel: {
    textTransform: 'none',
    fontWeight: '600',
    fontSize: 15.2,
    lineHeight:22.8,
  } as TextStyle,

  indicator: {
    backgroundColor: colors.brand,
    height: 3,
    borderRadius: 999,
  } as ViewStyle,
});
