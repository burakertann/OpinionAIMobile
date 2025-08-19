import { scaleWidth as sw, scaleHeight as sh, scaleFont as sf } from '@raahimkhan23/react-native-responsive-utils';
import type { EdgeInsets } from 'react-native-safe-area-context';
import { colors } from '../../theme/tokens';

export type ModalVariant = 'center' | 'sheet';

export const MODAL_STYLES: Record<ModalVariant, {
  align: 'center' | 'bottom';
  radius: number;
  backdrop: number;
  padX: number;   // figma px
  padY: number;   // figma px
  maxWidth?: number; // sadece center için
}> = {
  center: { align: 'center', radius: 12, backdrop: 0.5,  padX: 16, padY: 16, maxWidth: 380 },
  sheet:  { align: 'bottom', radius: 14, backdrop: 0.5,  padX: 16, padY: 12 },
};

export const MODAL_TYPOGRAPHY = {
  title:   { fontFamily: 'PlusJakartaSans-Bold',    fontWeight: '700' as const, fontSize: sf(20), color: '#212529' },
  message: { fontFamily: 'PlusJakartaSans-SemiBold',fontWeight: '600' as const, fontSize: sf(13), color: '#718096' },
};

export function getModalLayout(
  screenW: number,
  screenH: number,
  insets: EdgeInsets,
  variant: ModalVariant,
  overrides?: { maxWidth?: number; maxHeightRatio?: number }
) {
  const t = MODAL_STYLES[variant];
  const padX = sw(t.padX);
  const padY = sh(t.padY);

  const maxWidth = overrides?.maxWidth ?? t.maxWidth ?? screenW;
  const width = variant === 'center' ? Math.min(screenW * 0.9, maxWidth) : screenW;

  const ratio = overrides?.maxHeightRatio ?? 0.9;
  const usableH = screenH - insets.top - insets.bottom;
  const maxHeight = Math.min(usableH * ratio, screenH * 0.95);

  return { width, maxHeight, padX, padY };
}
