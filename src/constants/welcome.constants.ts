// Welcome Screen Constants
export const WELCOME_CONSTANTS = {
  // Chip kategorileri
  HEADER_CHIPS: ['Metni özetle', 'Plan yap', 'Tavsiye al'],
  FOOTER_CHIPS: ['Verileri analiz et', 'Daha fazlası'],
  
  // Banner segments for legal text
  BANNER_SEGMENTS: [
    { text: "Opinion AI'ye ileti göndererek" },
    { text: 'Şartlarımızı', underline: true, url: 'https://opinionmina.com/' },
    { text: 'kabul etmiş,' },
    { text: 'Gizlilik', underline: true, url: 'https://opinionmina.com/' },
    { text: 'Politikamızı', underline: true, url: 'https://opinionmina.com/' },
    { text: 'okumuş olursun. Bkz.' },
    { text: 'Çerez Tercihleri.', underline: true, url: 'https://opinionmina.com/' },
  ],
  
  // Gradient text konfigürasyonu
  GRADIENT_TEXTS: {
    primary: {
      text: "Tıpta Güvenilir",
      colors: ['rgba(255, 255, 255, 0.9)', 'rgba(255, 255, 255, 0.58)'] as const,
      start: { x: 0, y: 0.6 },
      end: { x: 1, y: 0.4 },
      fontSize: 43.19,
      lineHeight: 43,
      letterSpacing: -1.52,
      fontFamily: 'PlusJakartaSans-SemiBold',
      fontWeight: '600',
    },
    secondary: {
      text: "İkinci Görüş",
      colors: ['#FFF4D7', '#DADDFB', '#D8FFDC'] as const,
      locations: [0, 0.63, 1],
      start: { x: 0.1, y: 1 },
      end: { x: 0.9, y: 0 },
      fontSize: 58.53,
      lineHeight: 58.43,
      letterSpacing: -1.78,
      fontFamily: 'PlusJakartaSans-Bold',
      fontWeight: '700',
    },
  },
  
  // Logo boyutları
  LOGOS: {
    opinion: {
      width: 133,
      height: 26,
    },
    rings: {
      width: 752,
      height: 569,
      topOffset: 124,
      leftOffset: -279,
    },
  },
  
  // Layout konfigürasyonu  
  LAYOUT: {
    contentMaxWidth: 404,
    contentPadding: 35,
    headerPadding: 12.11,
    bottomGap: 52,
    bannerTopMargin: 12,
    logoSectionGap: 24,
    contentGap: 31,
    mainContentTopPadding: 178.66,
    chipContainerWidth: 334,
    chipGap: 13,
    footerChipTopMargin: 10,
    centerBoxGap: 5,
    headerTitleLeftMargin: 40,
    footerChipMargin: 6,
  },
} as const;

// Type definitions for better backend integration
export type WelcomeChipData = {
  id: string;
  label: string;
  category: 'header' | 'footer';
  action?: string;
  priority?: number;
};

export type WelcomeBannerSegment = {
  text: string;
  underline?: boolean;
  url?: string;
  onPress?: () => void;
};

export type WelcomeGradientConfig = {
  text: string;
  colors: readonly string[];
  locations?: readonly number[];
  start: { x: number; y: number };
  end: { x: number; y: number };
  fontSize: number;
  lineHeight: number;
  letterSpacing: number;
  fontFamily: string;
  fontWeight: string;
};

// Backend ready data structures
export const WELCOME_BACKEND_MODEL = {
  chips: [
    ...WELCOME_CONSTANTS.HEADER_CHIPS.map((label, index) => ({
      id: `header_chip_${index}`,
      label,
      category: 'header' as const,
      priority: index + 1,
    })),
    ...WELCOME_CONSTANTS.FOOTER_CHIPS.map((label, index) => ({
      id: `footer_chip_${index}`,
      label,
      category: 'footer' as const,
      priority: index + 1,
    })),
  ],
  
  bannerSegments: WELCOME_CONSTANTS.BANNER_SEGMENTS.map((segment, index) => ({
    id: `banner_segment_${index}`,
    ...segment,
  })),
  
  gradientTexts: Object.entries(WELCOME_CONSTANTS.GRADIENT_TEXTS).map(([key, config]) => ({
    id: key,
    ...config,
  })),
} as const;
