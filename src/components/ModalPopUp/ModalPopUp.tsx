// BasicModal.tsx (kısa, çalışır yapı)
import React from 'react';
import { Modal, View, Text, Pressable } from 'react-native';
import type { SvgProps } from 'react-native-svg';
import AroundLogo from '../../assets/svgs/around_logo.svg';
import TestButton from '../common/TestButton';
import MorCheckIcon from '../../assets/svgs/mor_check_icon.svg';
import { StyleSheet } from 'react-native';
// import styles from '../../screens/CasesScreen/style'; // Removed unused import
type Props = {
  visible?: boolean;
  title?: string;
  message?: string;
  primaryLabel?: string;
  onPrimary?: () => void;
  onClose?: () => void;
  backdropClosable?: boolean;
  LogoSvg?: React.ComponentType<SvgProps>;
  features?: string[];
};

export default function BasicModal({
  visible = false,
  title = 'Opinion AI Pro',
  message = 'Gelişmiş özelliklerle tıbbi danışmanlığınızı bir üst seviyeye taşıyın.',
  primaryLabel = '₺199 karşılığında yükseltin',
  onPrimary,
  onClose,
  backdropClosable = true,
  LogoSvg,
  features,
}: Props) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose} // Android geri tuşu
      presentationStyle="overFullScreen"
    >
      {/* Backdrop */}
      <Pressable
        style={[StyleSheet.absoluteFillObject, { backgroundColor: 'rgba(0,0,0,0.5)' }]}
        onPress={backdropClosable ? onClose : undefined}
      />
      {/* Merkez kart konteyneri */}
      <View style={[StyleSheet.absoluteFillObject,
    { justifyContent: 'center', alignItems: 'center', zIndex: 1 }]}>
        <View style={{
          width: 340, borderRadius: 17, backgroundColor: 'white',
          paddingHorizontal: 20, paddingVertical: 24, alignItems : 'center'
        }}>
          {LogoSvg ? <LogoSvg width={50} height={50} /> : <AroundLogo width={75} height={75} />}
          <Text style={{
            color: '#212529', fontFamily: 'PlusJakartaSans-Bold',
            fontSize: 24, lineHeight: 30, fontWeight: '700', marginTop: 8
          }}>
            {title}
          </Text>

          <Text style={{
            color: '#404040', fontFamily: 'PlusJakartaSans-SemiBold',
            fontSize: 15, lineHeight: 20, fontWeight: '600',
            textAlign: 'center', marginTop: 12
          }}>
            {message}
          </Text>

          {/* Özellikler */}
        {features?.length ? (
          <View style={{ marginTop: 18 }}>
            {features.map((f, i) => (
              <View key={`${i}-${f}`} style={{ flexDirection: 'row', alignItems: 'center', marginTop: 10 }}>
                <MorCheckIcon width={18} height={18} />
                <Text style={{ color:'#718096', fontFamily:'PlusJakartaSans-SemiBold', fontSize:16, fontWeight:'600', lineHeight:20, marginLeft:10 }}>
                  {f}
                </Text>
              </View>
            ))}
          </View>
        ) : null}

          <TestButton
            variant="SimdiUyeOlun"
            label={primaryLabel}
            onPress={() => onPrimary?.()}
            style={{ width: 291, height: 60, alignSelf: 'center', marginTop: 24 }}
          />
        </View>
      </View>
    </Modal>
  );
}
