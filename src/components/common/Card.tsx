// src/components/common/PlanCard.tsx
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { colors } from '../../theme/tokens';
import { Dimensions } from "react-native";
const { width: screenW, height: screenH } = Dimensions.get("window");
import TestButton from '../common/TestButton';
import {
  scaleWidth as sw,
  scaleHeight as sh,
  scaleFont as sf,
} from '@raahimkhan23/react-native-responsive-utils';
import type { Variant as ButtonVariant } from '../common/Button.styles';
import CheckIcon from '../../assets/svgs/CheckIcon.svg';
import CrossIcon from '../../assets/svgs/CrossIcon.svg';

const BASE_WIDTH = 428;
const BASE_HEIGHT = 926;

const wpn = (figmaPx: number) => (figmaPx / BASE_WIDTH) * screenW;
const hpn = (figmaPx: number) => (figmaPx / BASE_HEIGHT) * screenH;

type Props = {
  title: string;               // Örn: "Ücretsiz", "Plus", "Pro"
  price?: string;               // Örn: "₺49.9"
  currency?: string;             // Örn: "/ay"
  period?: string;
  features?: string[];
  goodFeatures?: string[];          // madde madde
  badFeatures?: string[];
  ctaLabel: string;            // Örn: "Satın Al", "Planı Seç"
  onPress?: () => void;
  buttonVariant?: ButtonVariant;     // öne çıkarılmış kart (mor border/shadow)
};

export default function PlanCard({
  title, price, period = '/ay', features, ctaLabel, onPress,buttonVariant,goodFeatures,badFeatures
}: Props) {
  
  const positives = goodFeatures ?? features ?? [];
  const negatives = badFeatures ?? [];
  const normalized = [
    ...positives.map(t => ({ text: t, ok: true })),
    ...negatives.map(t => ({ text: t, ok: false })),
  ];

  return (
    <View style={[styles.card]}>
      {/* Başlık */}
      <Text style={[styles.title]}>{title}</Text>

      {/* Fiyat */}
      <View style={styles.priceRow}>
        <Text style={styles.price}>{price}</Text>
        {!!period && <Text style={styles.period}>{period}</Text>}
      </View>

      {/* Özellikler */}
      <View style={styles.list}>
          {normalized.map((f, i) => (
            <View key={`${i}-${f.text}`} style={styles.featRow}>
              {f.ok ? (
                <CheckIcon width={sw(18)} height={sw(18)}/>
              ) : (
                <CrossIcon width={sw(18)} height={sw(18)} />
              )}
              <Text style={[styles.item]}>
                {f.text}
              </Text>
            </View>
          ))}
      </View>

      {/* CTA */}
      <TestButton
      label= {ctaLabel}
      variant = {buttonVariant}
      onPress={onPress}
      >
      </TestButton> 
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderRadius: 12,
    paddingHorizontal : wpn(25),
    paddingVertical : hpn(24),
    minWidth : wpn(280),
    maxWidth : wpn(400),
    flexDirection : 'column',
    borderColor : colors.brand,
    borderWidth: 1,
    shadowColor: 'rgba(104, 16, 138, 0.15)',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 16,
    elevation: 2,
    alignItems : 'center',
    marginBottom : hpn(20),
  },

  title: { 
    fontSize: sf(24), 
    fontWeight: '700',
    fontFamily : 'PlusJakartaSans-Bold',
    color: colors.brand,
    lineHeight : sf(33.6),
    letterSpacing : 0,
  },
  priceRow: 
  { 
    flexDirection: 'row', 
    alignItems: 'center', 
    gap: 6 
  },
  price: 
  { 
    fontSize: sf(40), 
    fontWeight: '700',
    fontFamily : 'PlusJakartaSans-Bold',
    color: '#333333',
    lineHeight : sf(60),
    letterSpacing : 0, 
  },
  period: 
  { 
    fontSize: sf(20),
    fontWeight : '500',
    fontFamily : 'PlusJakartaSans-Medium', 
    color: '#666666', 
    lineHeight : sf(30),
  },
  list: { gap: wpn(8),marginBottom : wpn(8)},
  item: 
  { 
    fontSize: sf(14), 
    fontWeight : '400',
    fontFamily : 'PlusJakartaSans-Light',
    color: '#666666',
    lineHeight : sf(21.6)
  },
  featRow: { flexDirection: 'row', alignItems: 'center', gap: wpn(8), paddingVertical: hpn(4) },
  featText: { fontSize: sf(14), color: '#1F2937', lineHeight: sf(21) },
});
