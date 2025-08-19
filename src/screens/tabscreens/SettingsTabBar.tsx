// src/features/settings/SettingsTabBar.tsx
import * as React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { MaterialTopTabBarProps } from '@react-navigation/material-top-tabs';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../../theme/tokens';

// 🔔 İKONLAR — kendi svg yollarınla değiştir
import PersonIcon from '../../assets/svgs/tab_person_icon.svg';
import BellIcon from '../../assets/svgs/ring_icon.svg';
import ShieldIcon from '../../assets/svgs/security_logo.svg';
import InfoIcon from '../../assets/svgs/info_icon.svg';

import Ayarlar from '../../assets/svgs/ayarlar.svg';

const ICONS: Record<string, React.ComponentType<any>> = {
  account: PersonIcon,
  notifications: BellIcon,
  privacy: ShieldIcon,
  about: InfoIcon,
};

export default function SettingsTabBar({
  state, descriptors, navigation,
}: MaterialTopTabBarProps) {
  return (
    <SafeAreaView style={styles.header} edges={['top']}>
      <View style = {{marginTop : -45}}>
        <Ayarlar>
        </Ayarlar>
      </View>
      <View style={styles.menuCol}>
        {state.routes.map((route, index) => {
          const focused = state.index === index;
          const { options } = descriptors[route.key];
          const label = (options.title as string) ?? route.name;
          const Icon = ICONS[route.name] ?? InfoIcon;

          return (
            <Pressable
              key={route.key}
              accessibilityRole="tab"
              accessibilityState={{ selected: focused }}
              onPress={() => navigation.navigate(route.name)}
              style={({ pressed }) => [
                styles.item,
                focused && styles.itemActive,
                pressed && !focused && { opacity: 0.9 },
              ]}
            >
              <Icon
                width={20}
                height={20}
                // SVG'ine göre fill/stroke kullan; çoğu outline ikon stroke ile boyanır
                stroke={focused ? colors.white : '#7A7A7A'}
                fill="none"
              />
              <Text style={[styles.label, focused && styles.labelActive]}>
                {label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  // Üst header (tamamen beyaz) + alt ayırıcı
  header: {
    backgroundColor: colors.white,
    paddingHorizontal: 16,
    paddingTop: 0,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#D0D0D0',
    maxHeight : 300,
  },
  // ALT ALTA menü
  menuCol: {
    marginTop : 16,
    flexDirection: 'column',
    gap: 4, // RN sürümün desteklemiyorsa her item'a marginBottom:16 ver
  },
  // Geniş pill buton (ikon+metin solda)
  item: {
    width: '100%',
    minHeight: 46.8,
    borderRadius: 16,
    backgroundColor: 'transparent',
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  itemActive: {
    backgroundColor: colors.brand,
    borderColor: colors.brand,
  },
  label: {
    marginLeft: 12,
    fontSize: 22,     // görseldeki büyük başlık hissi
    lineHeight: 28,
    fontWeight: '700',
    color: '#6B7280', // pasif gri
  },
  labelActive: {
    color: colors.white,
  },
});
