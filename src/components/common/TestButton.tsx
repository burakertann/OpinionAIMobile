import React from 'react';
import { 
  TouchableOpacity, 
  Text, 
  ViewStyle, 
  TextStyle 
} from 'react-native';
import {
  scaleWidth as sw,
  scaleHeight as sh,
  scaleFont as sf,
} from '@raahimkhan23/react-native-responsive-utils';

// Stil ve Tipografi dosyalarını import ediyoruz
import { BUTTON_STYLES, TYPOGRAPHY_STYLES, type Variant } from '../common/Button.styles';

/**
 * Butonun dışarıdan alabileceği özellikler (props).
 */
type Props = {
  label: string;
  variant?: Variant;
  onPress?: () => void;
  disabled?: boolean;
  style?: ViewStyle;
};

/**
 * Projedeki tüm buton ihtiyaçlarını karşılayan, Figma ile uyumlu, esnek buton component'i.
 */
export default function Button({
  label,
  variant = 'SoftButton',
  onPress,
  disabled = false,
  style,
}: Props) {
  // Seçilen varyanta göre stil objelerini al
  const styles = BUTTON_STYLES[variant] ?? BUTTON_STYLES.SoftButton;
  const typoStyles = TYPOGRAPHY_STYLES[variant] ?? TYPOGRAPHY_STYLES.SoftButton;

  // Stilleri oluştur
  const containerStyle: ViewStyle = {
    // Temel stiller
    backgroundColor: styles.bg,
    borderColor: styles.borderColor ?? 'transparent',
    borderWidth: styles.borderWidth ?? 0,
    borderRadius: sw(styles.radius),
    paddingHorizontal: sw(styles.paddingX),
    paddingVertical: sh(styles.paddingY),

    // İçeriği (sadece metin) hizalamak için
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row', // Tek eleman olsa da 'row' merkezleme için en güvenlisidir
  };

  // Eğer `width` değeri 'hug' değilse, sabit genişliği uygula
  if (styles.width !== 'hug') {
    containerStyle.width = sw(styles.width);
  }

  // Eğer `height` değeri 'hug' değilse, sabit yüksekliği uygula
  if (styles.height !== 'hug') {
    containerStyle.height = sh(styles.height);
  }

  const textStyle: TextStyle = {
    // Tipografi objesinden gelen stil özellikleri
    fontSize: sf(typoStyles.fontSize),
    color: styles.text,
    fontFamily: typoStyles.fontFamily,
    fontWeight: typoStyles.fontWeight,
    letterSpacing: typoStyles.letterSpacing,
    textTransform: typoStyles.textTransform,
    lineHeight: typoStyles.lineHeightPercent 
      ? sh(typoStyles.fontSize * (typoStyles.lineHeightPercent / 100)) 
      : undefined,
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.7}
      disabled={disabled}
      style={[
        containerStyle,
        disabled && { opacity: 0.5 },
        style,
      ]}
    >
      {/* --- Sadece Text componenti kaldı --- */}
      <Text allowFontScaling={false} style={textStyle}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}