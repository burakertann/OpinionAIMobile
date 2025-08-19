import React from 'react';
import { View, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { colors } from '../theme/tokens';
import {
  scaleWidth as sw,
  scaleHeight as sh,
  scaleFont as sf,
} from '@raahimkhan23/react-native-responsive-utils';

export type BannerSegment = {
  text: string;
  onPress?: () => void;       // varsa tıklanabilir link
  underline?: boolean;        // altı çizili görünüm
  style?: TextStyle;          // nadiren yerel override
};

type Props = {
  segments: BannerSegment[];  // metni parçalar halinde veriyoruz
  containerStyle?: ViewStyle; // ekran bazlı konum/kenar boşluğu
  textStyle?: TextStyle;      // genel metin stili
  bgColor?: string;           // default: brand
  textColor?: string;         // default: white
};

export default function InfoBanner({
  segments,
  containerStyle,
  textStyle,
  bgColor = colors.brand,
  textColor = colors.white,
}: Props) {
  return (
    <View style={[styles.container, { backgroundColor: bgColor }, containerStyle]}>
      <Text style={[styles.text, { color: textColor }, textStyle]}>
        {segments.map((s, i) => (
          <Text
            key={i}
            onPress={s.onPress}
            accessibilityRole={s.onPress ? 'link' : undefined}
            style={[
              s.style,
              s.underline && styles.underline,
            ]}
            suppressHighlighting
          >
            {s.text}
            {/* kelimeler arasında boşlukları koru (son parçada ekleme) */}
            {i < segments.length - 1 ? ' ' : ''}
          </Text>
        ))}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderTopLeftRadius: sw(10),
    borderTopRightRadius: sw(10),
    paddingHorizontal: sw(25),
    paddingVertical: sh(12),
  },
  text: {
    fontSize: sf(12),
    lineHeight: sf(12),
    textAlignVertical: 'center',
    textAlign : 'justify',
    fontFamily : 'PlusJakartaSans-Medium',
    fontWeight : '500',
  },
  underline: { textDecorationLine: 'underline' },
});
