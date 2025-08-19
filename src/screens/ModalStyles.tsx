import { scaleWidth as sw, scaleHeight as sh, scaleFont as sf } from '@raahimkhan23/react-native-responsive-utils';
import type { EdgeInsets } from 'react-native-safe-area-context';
import { colors } from '../theme/tokens';


export type ModalVariant = 'center' | 'sheet' | 'success' | 'warning' | 'error';


export const MODAL_STYLES: Record<ModalVariant, {
  align: 'center' | 'bottom';
  radius: number;
  backdrop: number;
  padX: number;
  padY: number;
  maxWidth?: number;
}> = {
  center:    { align: 'center', radius: 12, backdrop: 0.5,  padX: 16, padY: 16, maxWidth: 380 },
  sheet:     { align: 'bottom', radius: 14, backdrop: 0.5,  padX: 16, padY: 12 },
  success:   { align: 'center', radius: 12, backdrop: 0.5,  padX: 16, padY: 16, maxWidth: 380 },
  warning:   { align: 'center', radius: 12, backdrop: 0.5,  padX: 16, padY: 16, maxWidth: 380 },
  error:     { align: 'center', radius: 12, backdrop: 0.5,  padX: 16, padY: 16, maxWidth: 380 },
};


export const MODAL_VARIANT_COLORS: Record<ModalVariant, {
  titleColor: string;
  icon?: React.ComponentType<any>;
}> = {
  center:    { titleColor: '#212529' },
  sheet:     { titleColor: '#212529' },
  success:   { titleColor: '#68108A' }, 
  warning:   { titleColor: '#68108A' }, 
  error:     { titleColor: '#68108A' }, 
};



export const MODAL_TYPOGRAPHY = {
  // --- "Hata" BAŞLIĞI İÇİN YENİ STİLLER ---
  title: { 
    fontFamily: 'PlusJakartaSans-Bold', 
    fontWeight: '700' as const,         
    fontSize: sf(30),                  
    lineHeight: sf(30),                 
    color: '#212529'                    
  },
  // --- "Geçersiz kod" MESAJI İÇİN YENİ STİLLER ---
  message: { 
    fontFamily: 'PlusJakartaSans-SemiBold', 
    fontWeight: '600' as const,             
    fontSize: sf(18),                      
    lineHeight: sf(24),                     
    color: '#718096'                
  },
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
  const width = variant === 'center' || variant === 'success' || variant === 'warning' || variant === 'error' 
    ? Math.min(screenW * 0.9, maxWidth) 
    : screenW;

  const ratio = overrides?.maxHeightRatio ?? 0.9;
  const usableH = screenH - insets.top - insets.bottom;
  const maxHeight = Math.min(usableH * ratio, screenH * 0.95);

  return { width, maxHeight, padX, padY };
}