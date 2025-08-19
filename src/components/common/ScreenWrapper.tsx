// src/components/common/ScreenWrapper.tsx
import React from 'react';
import { View, StyleSheet, StyleSheet as RNStyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SvgProps } from 'react-native-svg';
import { Dimensions } from 'react-native';
import { SafeAreaView, type Edge } from 'react-native-safe-area-context';
const { width, height } = Dimensions.get('window');

type Props = {
  children: React.ReactNode;
  BackgroundSvg?: React.ComponentType<SvgProps>;
  gradientColors?: readonly [string, string]; // opsiyonel
  bgColor?: string;
  safeEdges?: Edge[];
};

export default function ScreenWrapper({
  children,
  BackgroundSvg,
  gradientColors,
  bgColor = '#ffffffff',
  safeEdges = ['top', 'bottom'],
}: Props) {
  return (
    <View style={[styles.root, { backgroundColor: bgColor }]}>
      {gradientColors ? (
        <LinearGradient
          colors={gradientColors}
          style={RNStyleSheet.absoluteFillObject}
        />
      ) : null}

      {BackgroundSvg ? (
        <BackgroundSvg
          width="100%"
          height="100%"
          preserveAspectRatio="xMidYMid slice"
          style={StyleSheet.absoluteFillObject}
        />
      ) : null}

      {/* Sadece üst güvenli alanı koru; altı arka plan kaplasın */}
      <SafeAreaView style={styles.content} edges={['top','bottom']}>
        {children}
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  content: { flex: 1 },
});
