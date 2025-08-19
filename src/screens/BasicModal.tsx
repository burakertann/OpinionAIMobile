// src/features/settings/BasicModal.tsx

import React from 'react';
import { Modal, View, Text, StyleSheet, TouchableOpacity, Pressable, ScrollView, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { SvgProps } from 'react-native-svg';
import { colors } from '../theme/tokens';
import { MODAL_STYLES, MODAL_TYPOGRAPHY, getModalLayout, type ModalVariant, MODAL_VARIANT_COLORS } from './ModalStyles';

type Props = {
  visible?: boolean;
  title?: string;
  message?: string;
  variant?: ModalVariant; 
  primaryLabel?: string;
  onPrimary?: () => void;
  onClose?: () => void;
  backdropClosable?: boolean;
  LogoSvg?: React.ComponentType<SvgProps>;
  maxWidth?: number;
  maxHeightRatio?: number;
};

export default function BasicModal({
  visible = false,
  title,
  message,
  variant = 'center',
  primaryLabel = 'Tamam',
  onPrimary,
  onClose,
  backdropClosable = true,
  LogoSvg,
  maxWidth,
  maxHeightRatio,
}: Props) {
  const scheme = MODAL_STYLES[variant];
  
  const colorScheme = MODAL_VARIANT_COLORS[variant];

  const { width: screenW, height: screenH } = useWindowDimensions();
  const insets = useSafeAreaInsets();

  const { width, maxHeight, padX, padY } =
    getModalLayout(screenW, screenH, insets, variant, { maxWidth, maxHeightRatio });

  // Eğer onPrimary prop'u verilmediyse, varsayılan olarak onClose'u kullansın.
  const handlePrimary = onPrimary ?? onClose;

  return (
    <Modal transparent visible={visible} animationType="fade" statusBarTranslucent onRequestClose={onClose}>
      <Pressable
        style={[StyleSheet.absoluteFill, { backgroundColor: `rgba(0,0,0,${scheme.backdrop})` }]}
        onPress={backdropClosable ? onClose : undefined}
      />

      <View style={[styles.wrapper, scheme.align === 'center' ? styles.center : styles.bottom]} pointerEvents="box-none">
        <View
          style={[
            styles.card,
            variant === 'sheet'
              ? { width: '100%', maxHeight, paddingHorizontal: padX, paddingTop: padY, paddingBottom: Math.max(insets.bottom, 12),
                  borderTopLeftRadius: scheme.radius, borderTopRightRadius: scheme.radius }
              : { width, maxHeight, paddingHorizontal: padX, paddingTop: 10, paddingBottom: padY, borderRadius: scheme.radius }
          ]}
        >
          {/* Logo Svg'yi sadece 'center' varyantında gösteriyoruz */}
          {LogoSvg && variant === 'center' && (
            <View style={styles.logoBadge}>
              <LogoSvg width={64} height={64} />
            </View>
          )}

          <ScrollView bounces={false} showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 12 }}>
            {!!title && (
              <Text style={[
                styles.title,
                styles.titleText,
                { color: colorScheme.titleColor }
              ]}>
                {title}
              </Text>
            )}
            {!!message && (
              <Text style={[styles.message, styles.messageText]}>
                {message}
              </Text>
            )}
          </ScrollView>

          <View style={styles.actions}>
            <TouchableOpacity onPress={handlePrimary} activeOpacity={0.7} style={styles.cta}>
              <Text style={styles.ctaText}>{primaryLabel}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}


const styles = StyleSheet.create({
  wrapper: { flex: 1, paddingHorizontal: 22 },
  center: { justifyContent: 'center',alignItems : 'center' },
  bottom: { justifyContent: 'flex-end' ,alignItems : 'center'},
  card: {
    backgroundColor: '#FFF',
    shadowColor: 'rgba(0,0,0,0.15)',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 1,
    shadowRadius: 18,
    elevation: 5,
    position: 'relative',
    alignItems : 'center',
    justifyContent : 'center',
  },
  logoBadge: {
    position: 'absolute',
    top: 0,
    alignSelf: 'center',
    width: 64, height: 64, borderRadius: 36,
    alignItems: 'center', justifyContent: 'center',
  },
  title:   { marginTop: 30},
  titleText: {
    fontFamily: 'PlusJakartaSans-SemiBold',
    fontWeight: '600',
    fontSize: 18,
    textAlign: 'center',
  },
  message: { marginTop: 10 },
  messageText: {
    fontFamily: 'PlusJakartaSans-Regular',
    fontWeight: '400',
    fontSize: 14,
    color: '#666666',
    textAlign: 'center',
  },
  actions: { marginTop: 14, alignItems: 'center', marginBottom: 10 },
  cta:     { backgroundColor: colors.brand, paddingVertical: 14, paddingHorizontal: 20, borderRadius: 12, minWidth: 220, alignItems: 'center' },
  ctaText: { color: '#FFF', fontWeight: '700', fontSize: 16 },
});