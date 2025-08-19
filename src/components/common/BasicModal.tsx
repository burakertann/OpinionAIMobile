import React from 'react';
import { Modal, View, Text, StyleSheet, TouchableOpacity, Pressable, ScrollView, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { SvgProps } from 'react-native-svg';
import { colors } from '../../theme/tokens';
import { MODAL_STYLES, MODAL_TYPOGRAPHY, getModalLayout, type ModalVariant } from './Modal.styles';

type Props = {
  visible?: boolean;
  title?: string;
  message?: string;
  variant?: ModalVariant;            // 'center' | 'sheet'
  primaryLabel?: string;
  onPrimary?: () => void;
  onClose?: () => void;
  backdropClosable?: boolean;
  LogoSvg?: React.ComponentType<SvgProps>; // hep floating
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
  const { width: screenW, height: screenH } = useWindowDimensions();
  const insets = useSafeAreaInsets();

  const { width, maxHeight, padX, padY } =
    getModalLayout(screenW, screenH, insets, variant, { maxWidth, maxHeightRatio });

  // floating rozet için üstte biraz yer aç

  return (
    <Modal transparent visible={visible} animationType="fade" statusBarTranslucent onRequestClose={onClose}>
      {/* backdrop */}
      <Pressable
        style={[StyleSheet.absoluteFill, { backgroundColor: `rgba(0,0,0,${scheme.backdrop})` }]}
        onPress={backdropClosable ? onClose : undefined}
      />

      {/* yerleşim */}
      <View style={[styles.wrapper, scheme.align === 'center' ? styles.center : styles.bottom]} pointerEvents="box-none">
        {/* kart */}
        <View
          style={[
            styles.card,
            variant === 'center'
              ? { width, maxHeight, paddingHorizontal: padX,paddingTop : 10, paddingBottom: padY, borderRadius: scheme.radius }
              : { width: '100%', maxHeight, paddingHorizontal: padX, paddingTop: padY, paddingBottom: Math.max(insets.bottom, 12),
                  borderTopLeftRadius: scheme.radius, borderTopRightRadius: scheme.radius },
          ]}
        >
          {/* floating logo */}
          {LogoSvg && variant === 'center' && (
            <View style={styles.logoBadge}>
              <LogoSvg width={64} height={64} />
            </View>
          )}

          <ScrollView bounces={false} showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 12 }}>
            {!!title && (
              <Text style={[styles.title, { fontFamily: MODAL_TYPOGRAPHY.title.fontFamily, fontWeight: MODAL_TYPOGRAPHY.title.fontWeight, fontSize: MODAL_TYPOGRAPHY.title.fontSize, color: MODAL_TYPOGRAPHY.title.color, textAlign: 'center' }]}>
                {title}
              </Text>
            )}
            {!!message && (
              <Text style={[styles.message, { fontFamily: MODAL_TYPOGRAPHY.message.fontFamily, fontWeight: MODAL_TYPOGRAPHY.message.fontWeight, fontSize: MODAL_TYPOGRAPHY.message.fontSize, color: MODAL_TYPOGRAPHY.message.color, textAlign: 'center' }]}>
                {message}
              </Text>
            )}
          </ScrollView>

          <View style={styles.actions}>
            <TouchableOpacity onPress={onPrimary} activeOpacity={0.7} style={styles.cta}>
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
  message: { marginTop: 10 },

  actions: { marginTop: 14, alignItems: 'center', marginBottom: 10 },
  cta:     { backgroundColor: colors.brand, paddingVertical: 14, paddingHorizontal: 20, borderRadius: 12, minWidth: 220, alignItems: 'center' },
  ctaText: { color: '#FFF', fontWeight: '700', fontSize: 16 },
});
