import { colors } from '../../theme/tokens';

export type Variant = 'Girisyapin' | 'KayitOlun' | 'Uyelik' |'Oneri'| 'IptalButton' | 'SoftButton'| 'Yonetin'| 'Planlar' | 'SimdiUyeOlun' | 'mevcutPlan';

export const BUTTON_STYLES: Record<Variant, {
  bg: string;
  text: string;
  borderWidth?: number;
  borderColor?: string;
  width: number | 'hug';
  paddingX: number;
  height: number | 'hug';
  paddingY: number;
  radius: number;
  gap?: number;

}> = {
  Girisyapin: {
    bg: colors.white, 
    text: colors.brand, 
    borderWidth: 0, 
    borderColor: 
    colors.brand,
    width: 'hug', 
    height: 'hug', 
    radius: 6,
    paddingX : 14,
    paddingY : 6, 
    gap: 0,
  },
  KayitOlun: {
    bg: colors.brand, 
    text: colors.white, 
    borderWidth: 0, 
    borderColor: colors.brand,
    width: 380, 
    height: 56, 
    radius: 14, 
    gap: 10,
    paddingX : 20,
    paddingY : 20,
  },
  Uyelik: {
    bg: colors.SubButtonBackGround, 
    text: colors.SubButtonText, 
    borderWidth: 0, 
    borderColor: colors.brand,
    width: 380, 
    height: 56, 
    radius: 14, 
    gap: 0,
    paddingX : 20,
    paddingY : 20,
  },
  Oneri: {
    bg: colors.white, 
    text: colors.brand, 
    borderWidth: 1, 
    borderColor: colors.brand,
    width: 'hug', 
    height: 48, 
    radius: 14, 
    gap: 10,
    paddingX : 10,
    paddingY : 0,
  },
  IptalButton: {
    bg: colors.cancelButtonBG, 
    text: colors.cancelButtonText, 
    borderWidth: 1, 
    borderColor: colors.cancelButtonBorder,
    width: 'hug', 
    height: 'hug', 
    radius: 6, 
    gap: 0,
    paddingX : 13,
    paddingY : 5,
  },
  SoftButton: {
    bg: colors.softButtonBG, 
    text: colors.softButtonText, 
    borderWidth: 1, 
    borderColor: colors.softButtonBorder,
    width: 'hug', 
    height: 'hug', 
    radius: 8, 
    gap: 0,
    paddingX : 21,
    paddingY : 11,
  },
  Yonetin: {
    bg: colors.white, 
    text: colors.yonetinButtonText, 
    borderWidth: 1, 
    borderColor: colors.yonetinButtonBorder,
    width: 'hug', 
    height: 'hug', 
    radius: 8, 
    gap: 0,
    paddingX : 13,
    paddingY : 5,
  },
  Planlar: {
    bg: colors.brand, 
    text: colors.white, 
    borderWidth: 0, 
    borderColor: colors.yonetinButtonBorder,
    width: 'hug', 
    height: 'hug', 
    radius: 8, 
    gap: 0,
    paddingX : 12,
    paddingY : 4,
  },
  SimdiUyeOlun: {
    bg: colors.brand, 
    text: colors.white, 
    borderWidth: 0, 
    borderColor: colors.brand,
    width: 230, 
    height: 56, 
    radius: 14, 
    gap: 10,
    paddingX : 20,
    paddingY : 20,
  },
  mevcutPlan: {
    bg: colors.softButtonBG, 
    text: colors.softButtonText, 
    borderWidth: 1, 
    borderColor: colors.softButtonBorder,
    width: 230, 
    height: 56, 
    radius: 14, 
    gap: 10,
    paddingX : 20,
    paddingY : 20,
  }

};

export const TYPOGRAPHY_STYLES: Record<Variant, {
  fontFamily?: string;
  fontWeight?: 'normal' | 'bold' | '400' |'500' | '600' | '700' | '800';
  letterSpacing?: number;
  textTransform?: 'none' | 'uppercase' | 'lowercase' | 'capitalize';
  lineHeightPercent?: number;
  fontSize: number;
}> = {
  Girisyapin:  { 
    fontFamily: 'PlusJakartaSans-Bold',
    fontWeight: '700', 
    letterSpacing: 0,
    lineHeightPercent: 120,
    fontSize : 12,
  },
  KayitOlun:  { 
    fontFamily: 'PlusJakartaSans-Bold',
    fontWeight: '700', 
    letterSpacing: 0,
    lineHeightPercent: 100,
    fontSize : 18,
  },

  Uyelik:      { 
    fontFamily: 'PlusJakartaSans-Regular',
    fontWeight: '400', 
    letterSpacing: 0,
    lineHeightPercent: 100,
    fontSize : 16,
  },
  Oneri:       { 
    fontFamily: 'PlusJakartaSans-Medium',
    fontWeight: '500', 
    letterSpacing: 0,
    lineHeightPercent: 120,
    fontSize : 12,
  },
  IptalButton: { 
    fontFamily: 'PlusJakartaSans-SemiBold',
    fontWeight: '600', 
    letterSpacing: 0,
    lineHeightPercent: 120,
    fontSize : 14,
  },
  SoftButton:  { 
    fontFamily: 'PlusJakartaSans-Medium',
    fontWeight: '500', 
    letterSpacing: 0,
    lineHeightPercent: 133,
    fontSize : 16,
  },
  Yonetin:{
    fontFamily: 'PlusJakartaSans-Medium',
    fontWeight: '500', 
    letterSpacing: 0,
    lineHeightPercent: 150,
    fontSize : 14,
  },
  Planlar: {
    fontFamily: 'PlusJakartaSans-SemiBold',
    fontWeight: '600', 
    letterSpacing: 0,
    lineHeightPercent: 150,
    fontSize : 14,
  },
  SimdiUyeOlun : {
    fontFamily: 'PlusJakartaSans-Bold',
    fontWeight: '700', 
    letterSpacing: 0,
    lineHeightPercent: 100,
    fontSize : 18,
  },
  mevcutPlan : {
    fontFamily: 'PlusJakartaSans-Bold',
    fontWeight: '700', 
    letterSpacing: 0,
    lineHeightPercent: 100,
    fontSize : 18,
  }

};