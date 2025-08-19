// Button.tsx
import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { colors } from '../../theme/tokens';
import {
  scaleWidth as sw,
  scaleHeight as sh,
  scaleFont as sf,
} from '@raahimkhan23/react-native-responsive-utils';

export type Variant = 'Girisyapin' | 'KayitOlun' | 'Uyelik' | 'IptalButton' | 'SoftButton';
export type Size = 'xs' | 'sm' | 'md' | 'lg';

type Props = {
  label: string;                 // iç yazı
  variant?: Variant;             // buton teması
  size?: Size;                   // buton boyu
  onPress?: () => void;          // basılma
  style?: ViewStyle;             // dış stil override
  textStyle?: TextStyle;         // metin stil override
  height?: number;               // Figma px (override)
  width?: number;                // Figma px (override)
  disabled?: boolean;            // pasif
};

// -------- Variant (tema/kenarlık) --------
const VARIANTS: Record<Variant, {
  bg: string;
  text: string;
  borderWidth?: number;
  borderColor?: string;
}> = {
  Girisyapin:  { bg: colors.white,                text: colors.brand,           borderWidth: 0, borderColor: colors.brand },
  KayitOlun:   { bg: colors.brand,                text: colors.white,           borderWidth: 0, borderColor: colors.brand },
  Uyelik:      { bg: colors.SubButtonBackGround,  text: colors.SubButtonText,   borderWidth: 0, borderColor: colors.brand },
  IptalButton: { bg: colors.cancelButtonBG,       text: colors.cancelButtonText, borderWidth: 1, borderColor: colors.cancelButtonBorder },
  SoftButton:  { bg: colors.softButtonBG,         text: colors.softButtonText,  borderWidth: 1, borderColor: colors.softButtonBorder },
};

// -------- Size (Figma px → scale) --------
const SIZE_TOKENS: Record<Size, { h: number; px: number; py: number; font: number }> = {
  xs: { h: 28, px: 12, py: 8,  font: 12 },
  sm: { h: 44, px: 16, py: 10, font: 14 },
  md: { h: 52, px: 20, py: 12, font: 16 },
  lg: { h: 56, px: 24, py: 14, font: 18 },
};



export default function Button({
  label,
  variant = 'SoftButton',   // güvenli default
  size = 'md',              // boyut default
  onPress,
  style,
  textStyle,
  height,
  width,
  disabled = false,
}: Props) {
  const scheme = VARIANTS[variant] ?? VARIANTS.SoftButton;
  const tok = SIZE_TOKENS[size] ?? SIZE_TOKENS.md;

  // Ölçü override’ları (Figma px → scale)
  const sizeStyle: ViewStyle[] = [];
  if (height != null) sizeStyle.push({ height: sh(height), paddingVertical: 0 });
  if (width  != null) sizeStyle.push({ width:  sw(width) });

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.7}
      disabled={disabled}
      style={[
        styles.base,
        {
          paddingHorizontal: sw(tok.px),
          paddingVertical: sh(tok.py),
          borderRadius: sw(7),
        },
        { backgroundColor: scheme.bg },
        { borderColor: scheme.borderColor ?? 'transparent', borderWidth: scheme.borderWidth ?? 0 },
        ...sizeStyle,                    // height/width override (geldiyse)
        disabled && { opacity: 0.5 },    // state
        style,                           // dış override
      ]}
    >
      <Text
        allowFontScaling={false}
        numberOfLines={1}
        style={[
          {
            fontSize: sf(tok.font),
            lineHeight: sh(Math.round(tok.font * 1.2)),
            fontWeight: '600',
            color: scheme.text,
          },
          textStyle,
        ]}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
