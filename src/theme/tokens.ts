// src/theme/tokens.ts
import { ColorValue } from 'react-native';

type Gradient = readonly [ColorValue, ColorValue, ...ColorValue[]];

export const colors = {
  // Base colors
  white: '#FFFFFF',
  black: '#000000',

  // Brand colors
  brand: '#68108A',          // Primary purple
  brandLight: '#7B1FA2',     // Lighter shade for borders/accents
  
  // Background colors
  grayBg: '#F8F8F8',         // Light gray background
  backgroundLight: '#F9FAFB', // Promo sections
  
  // Text colors
  textPrimary: '#1F2937',    // Dark gray for primary text
  textSecondary: '#6B7280',  // Medium gray for secondary text
  textTertiary: '#9CA3AF',   // Light gray for placeholders
  textMuted: '#72727A',      // For inactive tabs
  
  // Input colors
  inputText: '#C0C0C0',
  inputBorder: '#E2E8F0',
  inputAreaText: '#94A3B8',
  
  // Button colors (organized by semantic meaning)
  button: {
    primary: {
      bg: '#68108A',
      text: '#FFFFFF',
    },
    secondary: {
      bg: '#F0F0F0',
      text: '#555555',
    },
    cancel: {
      bg: '#FFEBEE',
      text: '#D32F2F',
      border: '#D32F2F',
    },
    soft: {
      bg: '#F8F8F8',
      text: '#666666',
      border: '#D0D0D0',
    },
  },

  // Gradients (array olarak)
  gradients: {
    background: ['#99A6D5', '#68108A'] as const satisfies Gradient,
    textPrimary: ['#FFF4D7', '#DADEFB', '#68108A'] as const satisfies Gradient,
    textSecondary: ['rgba(255, 255, 255, 0.9)', 'rgba(255, 255, 255, 0.58)'] as const satisfies Gradient,
  },

  // Shadow
  shadow: 'rgba(78, 110, 192, 0.3)',
  
  // Legacy colors (to be deprecated)
  /** @deprecated Use colors.gradients.background */
  bgGradient: ['#99A6D5', '#68108A'],
  /** @deprecated Use colors.gradients.textPrimary */
  textGradient1: ['#FFF4D7', '#DADEFB', '#68108A'] as const satisfies Gradient,
  /** @deprecated Use colors.gradients.textSecondary */
  textGradient2: ['rgba(255, 255, 255, 0.9)', 'rgba(255, 255, 255, 0.58)'] as const satisfies Gradient,
  
  // Legacy - to be removed
  shadowBase: 'rgba(78, 110, 192, 0.3)',
  inputbartext: '#C0C0C0',
  inputbarborder: '#E2E8F0',
  inputAreatext: '#94A3B8',
  SubButtonBackGround: '#F0F0F0',
  SubButtonText: '#555555',
  cancelButtonBG: '#FFEBEE',
  cancelButtonText: '#D32F2F',
  cancelButtonBorder: '#D32F2F',
  softButtonBG: '#F8F8F8',
  softButtonText: '#666666',
  softButtonBorder: '#D0D0D0',
  yonetinButtonText: '#666666',
  yonetinButtonBorder: '#D0D0D0',
};

export const spacing = {
  xxs: 4,
  xs: 8,
  sm: 12,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const radii = {
  xs: 4,    // Small corners
  sm: 7,    // Button corners
  md: 12,   // Card corners
  lg: 16,   // Modal corners
  xl: 24,   // Chip corners (pill)
  xxl: 36,  // Large rounded elements
  full: 999, // Circular elements
};

export const fontSizes = {
  tiny: 7,
  caption: 10,   // Tab labels
  banner: 12,    // Banner text (legacy support)
  small: 12,     // Banner text
  body: 14,      // Regular text
  label: 16,     // Input labels
  title: 20,     // Screen titles
  h3: 24,        // Section headers
  h2: 44,        // Large headers
  h1: 58,        // Hero text
  altbar: 10,    // Legacy support
};

export const fontWeights = {
  light: '300' as const,
  regular: '400' as const,
  medium: '500' as const,
  semiBold: '600' as const,
  bold: '700' as const,
  extraBold: '800' as const,
};

export const shadows = {
  none: {},
  sm: {
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
    elevation: 2,
  },
  md: {
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  lg: {
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  
  // Legacy
  /** @deprecated Use shadows.md */
  soft: {
    shadowColor: colors.shadowBase,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 2.21,
    elevation: 2,
  },
};
