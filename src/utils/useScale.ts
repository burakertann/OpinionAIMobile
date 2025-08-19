import { useWindowDimensions } from 'react-native';

export const BASE_W = 428, BASE_H = 925;

/**
 * @deprecated Use useUnifiedScale instead for better performance and consistency
 * This hook will be removed in future versions
 */
export function useScale(factor = 0.5){
  console.warn('useScale is deprecated. Use useUnifiedScale instead.');
  
  const { width, height } = useWindowDimensions();
  const s=(v:number)=> (width/BASE_W)*v;
  const vs=(v:number)=> (height/BASE_H)*v;
  const ms=(v:number)=> v + (s(v)-v)*factor;
  return { s, vs, ms, width, height };
}
