import { useMemo } from 'react';
import { Dimensions } from 'react-native';
import { 
  scaleWidth as sw, 
  scaleHeight as sh, 
  scaleFont as sf 
} from '@raahimkhan23/react-native-responsive-utils';

const { width: screenW, height: screenH } = Dimensions.get('window');

// Base design dimensions from Figma
const BASE_WIDTH = 428;
const BASE_HEIGHT = 926;

/**
 * Unified scaling hook that provides all scaling methods in one place
 * Replaces multiple scattered scaling systems
 */
export function useUnifiedScale() {
  return useMemo(() => {
    // Original useScale method (horizontal, vertical, moderate)
    const s = (figmaPx: number) => sw(figmaPx);
    const vs = (figmaPx: number) => sh(figmaPx);
    const ms = (figmaPx: number) => sf(figmaPx);

    // Percentage-based scaling (wpn, hpn replacement)
    const wp = (figmaPx: number) => (figmaPx / BASE_WIDTH) * screenW;
    const hp = (figmaPx: number) => (figmaPx / BASE_HEIGHT) * screenH;

    // Direct responsive utils
    const width = screenW;
    const height = screenH;

    // Font scaling with minimum/maximum limits
    const font = (figmaPx: number, min = 10, max = 50) => {
      const scaled = sf(figmaPx);
      return Math.max(min, Math.min(max, scaled));
    };

    // Responsive spacing system
    const spacing = {
      xs: s(4),
      sm: s(8),
      md: s(16),
      lg: s(24),
      xl: s(32),
      xxl: s(48),
    };

    return {
      // Primary scaling methods
      s,     // horizontal scaling (width, paddingHorizontal, etc.)
      vs,    // vertical scaling (height, paddingVertical, etc.)
      ms,    // moderate scaling (balanced)
      
      // Percentage-based (for precise layouts)
      wp,    // width percentage
      hp,    // height percentage
      
      // Font with constraints
      font,
      
      // Direct values
      width,
      height,
      
      // Common spacing
      spacing,
      
      // Design constants
      BASE_WIDTH,
      BASE_HEIGHT,
    } as const;
  }, []);
}
