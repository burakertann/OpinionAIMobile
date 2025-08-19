// src/components/nav/BottomTabBar.tsx
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { SvgProps } from 'react-native-svg';
import { colors } from '../../theme/tokens';
import { useUnifiedScale } from '../../utils/useUnifiedScale';

// Constants
const CENTER_BUTTON_SIZE = 72;
const ICON_SCALE = 1.65;
const TOP_OVERLAP = 30;

type Tab = { 
  key: string; 
  label: string; 
  Icon: React.ComponentType<SvgProps>;
  onPress?: () => void; // Custom press handler for special tabs
};

type Props = {
  tabs: Tab[];
  activeKey: string;
  onTabPress: (key: string) => void;
  CenterIcon: React.ComponentType<SvgProps>;
  onCenterPress?: () => void;
  style?: ViewStyle;
};

export default function BottomTabBar({
  tabs,
  activeKey,
  onTabPress,
  CenterIcon,
  onCenterPress,
  style,
}: Props) {
  const insets = useSafeAreaInsets();
  const { s } = useUnifiedScale();

  const handleTabPress = (tab: Tab) => {
    if (tab.onPress) {
      tab.onPress(); // Use custom handler if provided
    } else {
      onTabPress(tab.key); // Use default handler
    }
  };

  const renderTab = (tab: Tab) => {
    const isActive = tab.key === activeKey;
    
    return (
      <TouchableOpacity
        key={tab.key}
        onPress={() => handleTabPress(tab)}
        activeOpacity={0.7}
        style={styles.tab}
      >
        <tab.Icon width={24} height={24} />
        <Text style={[styles.label, isActive && styles.labelActive]}>
          {tab.label}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={[
      styles.wrapper, 
      { 
        paddingBottom: s(10) + insets.bottom,
        height: CENTER_BUTTON_SIZE + insets.bottom 
      },
      style
    ]}>
      <View style={styles.topLine} />

      {/* Left tabs */}
      <View style={styles.sideRow}>
        {tabs.slice(0, 2).map(renderTab)}
      </View>

      {/* Center button */}
      <TouchableOpacity
        onPress={onCenterPress}
        activeOpacity={0.85}
        style={styles.centerBtn}
      >
        <CenterIcon 
          width={CENTER_BUTTON_SIZE * ICON_SCALE} 
          height={CENTER_BUTTON_SIZE * ICON_SCALE} 
          style={styles.centerIcon}
        />
      </TouchableOpacity>

      {/* Right tabs */}
      <View style={styles.sideRow}>
        {tabs.slice(2, 4).map(renderTab)}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    height: CENTER_BUTTON_SIZE,
    backgroundColor: '#FFF',
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingBottom: 10,
  },
  topLine: {
    position: 'absolute', 
    top: 0, 
    left: 0, 
    right: 0, 
    height: 2, 
    backgroundColor: '#E6EDF5',
  },
  sideRow: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
  },
  tab: { 
    alignItems: 'center',
    marginLeft: -20,
  },
  label: { 
    marginTop: 5, 
    fontSize: 13, 
    color: '#72727A', 
    fontWeight: '500',
  },
  labelActive: { 
    color: colors.brand,
  },
  centerBtn: {
    position: 'absolute',
    left: '49%',
    top: -20,
    width: CENTER_BUTTON_SIZE,
    height: CENTER_BUTTON_SIZE,
    borderRadius: CENTER_BUTTON_SIZE / 2,
    transform: [{ translateX: -(CENTER_BUTTON_SIZE / 2) }],
    backgroundColor: colors.brand,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 5,
    borderColor: '#FFF',
    shadowColor: 'rgba(0,0,0,0.25)',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 1,
    shadowRadius: 12,
    elevation: 8,
  },
  centerIcon: {
    marginTop: 18,
  },
});
