// src/components/common/Chip.tsx
import React from 'react';
import { Text, StyleSheet, TouchableOpacity, ViewStyle,TextStyle } from 'react-native';
import { colors, fontWeights } from '../theme/tokens';
import {
  scaleWidth as sw,
  scaleHeight as sh,
  scaleFont as sf,
} from '@raahimkhan23/react-native-responsive-utils';


type Props = {
  label: string;
  opacity?: number;
  style?: ViewStyle;       // grid içinden margin verebilmek için
  onPress?: () => void;
  textStyle?: TextStyle;
};

export default function Chip({ label, opacity = 1, style, onPress,textStyle }: Props) {
  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={onPress}
      style={[
        {
          backgroundColor: 'rgba(255,255,255,0.85)',
          borderRadius: sw(25),
          paddingHorizontal: sw(16),
          paddingVertical: sh(9),
          minHeight: sh(36),
          justifyContent: 'center',
        },
        { opacity },
        style,
      ]}
      hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
    >
      <Text style={[{ color: colors.brand, 
        fontSize: sf(15), 
        fontWeight: '500' ,
        fontFamily : 'PlusJakartaSans-Medium',
        lineHeight : sf(15),
        verticalAlign : 'middle'},textStyle,]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}
