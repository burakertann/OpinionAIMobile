import { StyleSheet } from 'react-native';
import { colors, fontSizes, fontWeights } from '../theme/tokens';
import type { useUnifiedScale } from '../utils/useUnifiedScale';

export function createWelcomeStyles(scale: ReturnType<typeof useUnifiedScale>) {
  const { s, vs, wp, hp, font } = scale;
  
  return StyleSheet.create({
    // Container styles
    container: {
      flex: 1,
    },
    
    // Header styles
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      width: '100%',
      paddingHorizontal: wp(12.11),
      justifyContent: 'space-between',
      gap: s(56),
    },
    leftSection: {
      flex: 1,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    centerBox: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      gap: wp(5),
    },
    headerTitle: {
      fontSize: font(fontSizes.small),
      fontWeight: fontWeights.bold,
      color: colors.white,
      marginLeft: wp(40),
    },
    
    // Background styles
    backgroundRings: {
      position: 'absolute',
      top: hp(124),
      left: wp(-279),
      width: wp(752),
      height: hp(569),
      pointerEvents: 'none',
    },
    
    // Main content styles
    mainContent: {
      flex: 1,
      alignItems: 'center',
      paddingTop: hp(178.66),
    },
    contentWrapper: {
      width: '100%',
      maxWidth: wp(404),
      alignItems: 'center',
      gap: hp(31),
      paddingHorizontal: wp(35),
    },
    logoSection: {
      gap: hp(24),
      alignItems: 'center',
    },
    gradientTexts: {
      alignItems: 'center',
    },
    
    // Gradient text styles
    gradientText1: {
      fontSize: font(43.19),
      textAlign: 'center',
      lineHeight: font(43),
      letterSpacing: -1.52,
      fontFamily: 'PlusJakartaSans-SemiBold',
      fontWeight: '600',
    },
    gradientText2: {
      fontSize: font(58.53),
      textAlign: 'center',
      lineHeight: font(58.43),
      letterSpacing: -1.78,
      fontFamily: 'PlusJakartaSans-Bold',
      fontWeight: '700',
    },
    
    // Chip styles
    chipsContainer: {
      width: wp(334),
      alignItems: 'center',
    },
    topChips: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      gap: wp(13),
    },
    bottomChips: {
      flexDirection: 'row',
      justifyContent: 'center',
      marginTop: hp(10),
      gap: wp(13),
    },
    footerChip: {
      marginHorizontal: wp(6),
      opacity: 0.7,
    },
    
    // Bottom section styles
    bottomSection: {
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 0,
      width: '100%',
      gap: wp(52),
      paddingBottom: hp(0),
    },
    infoBanner: {
      marginTop: hp(12),
    },
  });
}

// Responsive breakpoints for backend configuration
export const WELCOME_RESPONSIVE_CONFIG = {
  breakpoints: {
    small: { width: 320, height: 568 },   // iPhone SE
    medium: { width: 428, height: 926 },  // Base design
    large: { width: 480, height: 1024 },  // Large phones
  },
  
  scalingFactors: {
    conservative: 0.8,  // Küçük ekranlar için
    normal: 1.0,        // Normal ekranlar
    generous: 1.2,      // Büyük ekranlar için
  },
  
  // Component visibility rules (backend tarafında kontrol edilebilir)
  visibility: {
    headerChips: { minWidth: 320 },
    footerChips: { minWidth: 360 },
    gradientTexts: { minHeight: 600 },
    backgroundRings: { minWidth: 400 },
  },
} as const;
