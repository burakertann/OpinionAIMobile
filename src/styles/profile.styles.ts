import { StyleSheet } from 'react-native';
import { colors, fontSizes, fontWeights, shadows } from '../theme/tokens';
import type { useUnifiedScale } from '../utils/useUnifiedScale';

export function createProfileStyles(scale: ReturnType<typeof useUnifiedScale>) {
  const { s, vs, font } = scale;
  
  return StyleSheet.create({
    // Container
    container: {
      flex: 1,
    },
    scrollContainer: {
      flex: 1,
    },
    scrollContent: {
      paddingVertical: vs(16),
    },
    
    // Header styles
    headerContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: s(16),
      paddingVertical: vs(20),
      backgroundColor: colors.white,
      ...shadows.sm,
    },
    avatarContainer: {
      marginRight: s(16),
    },
    avatar: {
      width: s(60),
      height: s(60),
      borderRadius: s(30),
    },
    avatarPlaceholder: {
      width: s(60),
      height: s(60),
      borderRadius: s(30),
      backgroundColor: colors.brand,
      justifyContent: 'center',
      alignItems: 'center',
    },
    avatarInitials: {
      fontSize: font(18),
      fontWeight: fontWeights.bold,
      color: colors.white,
    },
    userInfo: {
      flex: 1,
    },
    userName: {
      fontSize: font(fontSizes.title),
      fontWeight: fontWeights.semiBold,
      color: colors.textPrimary,
      marginBottom: vs(4),
    },
    userEmail: {
      fontSize: font(fontSizes.body),
      color: colors.textSecondary,
      marginBottom: vs(8),
    },
    planBadge: {
      backgroundColor: colors.brand + '20',
      paddingHorizontal: s(8),
      paddingVertical: vs(4),
      borderRadius: s(12),
      alignSelf: 'flex-start',
    },
    planText: {
      fontSize: font(fontSizes.small),
      fontWeight: fontWeights.medium,
      color: colors.brand,
    },
    editButton: {
      paddingHorizontal: s(12),
      paddingVertical: vs(6),
      borderRadius: s(6),
      borderWidth: 1,
      borderColor: colors.brand,
    },
    editButtonText: {
      fontSize: font(fontSizes.small),
      color: colors.brand,
      fontWeight: fontWeights.medium,
    },
    
    // Stats styles
    statsContainer: {
      paddingHorizontal: s(16),
      paddingVertical: vs(16),
      backgroundColor: colors.white,
      marginTop: vs(8),
    },
    statsTitle: {
      fontSize: font(fontSizes.label),
      fontWeight: fontWeights.semiBold,
      color: colors.textPrimary,
      marginBottom: vs(12),
    },
    statsGrid: {
      flexDirection: 'row',
      justifyContent: 'space-around',
    },
    statItem: {
      alignItems: 'center',
      flex: 1,
    },
    statIcon: {
      width: s(40),
      height: s(40),
      borderRadius: s(20),
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: vs(8),
    },
    statDot: {
      width: s(8),
      height: s(8),
      borderRadius: s(4),
    },
    statValue: {
      fontSize: font(fontSizes.h3),
      fontWeight: fontWeights.bold,
      color: colors.textPrimary,
    },
    statLabel: {
      fontSize: font(fontSizes.small),
      color: colors.textSecondary,
      textAlign: 'center',
    },
    memberSince: {
      fontSize: font(fontSizes.small),
      color: colors.textSecondary,
      textAlign: 'center',
      marginTop: vs(12),
    },
    
    // Sections styles
    sectionsContainer: {
      marginTop: vs(8),
    },
    section: {
      backgroundColor: colors.white,
      marginBottom: vs(8),
    },
    sectionHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: s(16),
      paddingVertical: vs(12),
      borderBottomWidth: 1,
      borderBottomColor: colors.inputBorder,
    },
    sectionTitle: {
      fontSize: font(fontSizes.label),
      fontWeight: fontWeights.medium,
      color: colors.textPrimary,
    },
    sectionChevron: {
      fontSize: font(fontSizes.small),
      color: colors.textSecondary,
    },
    sectionItems: {
      paddingVertical: vs(8),
    },
    sectionItem: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: s(16),
      paddingVertical: vs(12),
    },
    itemLeft: {
      flex: 1,
    },
    itemLabel: {
      fontSize: font(fontSizes.body),
      color: colors.textPrimary,
      marginBottom: vs(2),
    },
    itemValue: {
      fontSize: font(fontSizes.small),
      color: colors.textSecondary,
    },
    itemRight: {
      marginLeft: s(16),
    },
    actionButton: {
      padding: s(8),
    },
    actionButtonText: {
      fontSize: font(fontSizes.body),
      color: colors.brand,
    },
    
    // Actions styles
    actionsContainer: {
      paddingHorizontal: s(16),
      paddingVertical: vs(24),
      gap: vs(12),
    },
  });
}
