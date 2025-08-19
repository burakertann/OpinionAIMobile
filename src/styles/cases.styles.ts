import { StyleSheet } from 'react-native';
import { colors, fontSizes, fontWeights } from '../theme/tokens';
import type { useUnifiedScale } from '../utils/useUnifiedScale';

export function createCasesStyles(scale: ReturnType<typeof useUnifiedScale>) {
  const { s, vs, font } = scale;
  
  return StyleSheet.create({
    // Container styles
    container: {
      flex: 1,
    },
    
    // Header styles
    headerContainer: {
      paddingHorizontal: s(16),
      paddingVertical: vs(12),
      backgroundColor: colors.white,
      borderBottomWidth: 1,
      borderBottomColor: colors.inputBorder,
    },
    headerTitle: {
      fontSize: font(fontSizes.title),
      fontWeight: fontWeights.semiBold,
      color: colors.brand,
      textAlign: 'center',
      marginBottom: vs(12),
    },
    
    // Search styles
    searchInput: {
      backgroundColor: colors.grayBg,
      borderRadius: 12,
      paddingHorizontal: s(16),
      paddingVertical: vs(12),
      fontSize: font(fontSizes.body),
      color: colors.textPrimary,
      marginBottom: vs(12),
    },
    
    // Filter chips styles
    filterChips: {
      flexDirection: 'row',
      gap: s(8),
      marginBottom: vs(8),
    },
    filterChip: {
      backgroundColor: colors.grayBg,
      paddingHorizontal: s(12),
      paddingVertical: vs(6),
      borderRadius: 16,
    },
    filterChipActive: {
      backgroundColor: colors.brand,
    },
    filterChipText: {
      fontSize: font(fontSizes.small),
      color: colors.textSecondary,
    },
    filterChipTextActive: {
      color: colors.white,
    },
    
    // List styles
    listContainer: {
      flex: 1,
    },
    listContent: {
      padding: s(16),
      gap: s(10),
    },
    
    // Empty state styles
    emptyStateContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: s(24),
    },
    emptyStateContent: {
      alignItems: 'center',
      maxWidth: s(300),
    },
    emptyStateIcon: {
      width: s(80),
      height: s(80),
      backgroundColor: colors.grayBg,
      borderRadius: s(40),
      marginBottom: vs(24),
      justifyContent: 'center',
      alignItems: 'center',
    },
    emptyStateTitle: {
      fontSize: font(fontSizes.h3),
      fontWeight: fontWeights.semiBold,
      color: colors.textPrimary,
      textAlign: 'center',
      marginBottom: vs(8),
    },
    emptyStateDescription: {
      fontSize: font(fontSizes.body),
      color: colors.textSecondary,
      textAlign: 'center',
      lineHeight: font(fontSizes.body * 1.4),
      marginBottom: vs(24),
    },
  });
}
