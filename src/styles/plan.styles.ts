import { StyleSheet } from 'react-native';
import { colors } from '../theme/tokens';
import type { useUnifiedScale } from '../utils/useUnifiedScale';

export function createPlanStyles(scale: ReturnType<typeof useUnifiedScale>) {
  const { s, vs, font } = scale;
  
  return StyleSheet.create({
    // Container styles
    container: {
      flex: 1,
    },
    
    // Header styles
    header: {
      backgroundColor: '#FFFFFF',
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'row',
      height: s(48),
    },
    headerTitle: {
      fontSize: font(20),
      fontWeight: '500',
      fontFamily: 'PlusJakartaSans-Medium',
      color: colors.brand,
      lineHeight: font(25),
      letterSpacing: 0,
    },
    
    // Scroll view styles
    scrollView: {
      paddingHorizontal: s(74),
      paddingVertical: s(38),
    },
    
    // Promo section styles
    promoContainer: {
      marginTop: vs(40),
      marginHorizontal: -s(74),
      paddingHorizontal: s(24),
      padding: s(20),
      backgroundColor: '#F9FAFB',
      borderRadius: 16,
    },
    promoTitle: {
      fontSize: font(18),
      fontWeight: '600',
      fontFamily: 'PlusJakartaSans-SemiBold',
      color: '#1F2937',
      textAlign: 'center',
    },
    promoDescription: {
      fontSize: font(14),
      color: '#6B7280',
      textAlign: 'center',
      marginTop: vs(8),
      marginBottom: vs(16),
    },
    promoInput: {
      backgroundColor: '#FFFFFF',
      borderWidth: 1,
      borderColor: '#E5E7EB',
      borderRadius: 8,
      paddingHorizontal: s(16),
      paddingVertical: vs(12),
      fontSize: font(16),
      color: '#1F2937',
    },
    promoButton: {
      backgroundColor: colors.brand,
      borderRadius: 8,
      paddingVertical: vs(14),
      marginTop: vs(12),
      alignItems: 'center',
    },
    promoButtonText: {
      color: '#FFFFFF',
      fontSize: font(16),
      fontWeight: '600',
      fontFamily: 'PlusJakartaSans-SemiBold',
    },
  });
}

// Plan responsive breakpoints
export const PLAN_RESPONSIVE_CONFIG = {
  breakpoints: {
    compact: { maxWidth: 360 },   // Küçük telefonlar
    normal: { maxWidth: 428 },    // Normal telefonlar  
    expanded: { maxWidth: 768 },  // Tabletler
  },
  
  layouts: {
    compact: {
      cardPadding: 20,
      headerPadding: 12,
      promoHorizontalPadding: 16,
    },
    normal: {
      cardPadding: 74,
      headerPadding: 48,
      promoHorizontalPadding: 24,
    },
    expanded: {
      cardPadding: 100,
      headerPadding: 64,
      promoHorizontalPadding: 32,
    },
  },
} as const;
