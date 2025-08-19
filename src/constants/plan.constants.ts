// Plan Screen Constants
export const PLAN_CONSTANTS = {
  // Promotion
  PROMO_CODE: 'INDIRIM2025',
  
  // Plan features
  FEATURES: {
    FREE: [
      "Sınırsız Vaka Analizi",
      "Detaylı Raporlama", 
      "Özel Entegrasyonlar"
    ],
    FREE_EXCLUDED: [
      "Gelişmiş AI Modelleri",
      "Öncelikli Destek"
    ],
    PREMIUM: [
      "Sınırsız Vaka Analizi",
      "Detaylı Raporlama", 
      "Gelişmiş AI Modelleri",
      "Öncelikli Destek",
      "Özel Entegrasyonlar",
    ],
  },
  
  // Plan configurations
  PLANS: [
    {
      id: 'free',
      title: 'Ücretsiz',
      price: '₺0',
      period: '/ay',
      features: ["Sınırsız Vaka Analizi", "Detaylı Raporlama", "Özel Entegrasyonlar"],
      excludedFeatures: ["Gelişmiş AI Modelleri", "Öncelikli Destek"],
      ctaLabel: 'Mevcut Plan',
      buttonVariant: 'mevcutPlan',
      isCurrentPlan: true,
    },
    {
      id: 'plus',
      title: 'Plus',
      price: '₺49',
      period: '/ay',
      features: ["Sınırsız Vaka Analizi", "Detaylı Raporlama", "Gelişmiş AI Modelleri", "Öncelikli Destek", "Özel Entegrasyonlar"],
      ctaLabel: 'Şimdi Uye Olun',
      buttonVariant: 'SimdiUyeOlun',
      modalTitle: 'Opinion AI Plus',
      modalCTA: '₺49 karşılığında yükseltin',
    },
    {
      id: 'pro',
      title: 'Pro',
      price: '₺199',
      period: '/ay',
      features: ["Sınırsız Vaka Analizi", "Detaylı Raporlama", "Gelişmiş AI Modelleri", "Öncelikli Destek", "Özel Entegrasyonlar"],
      ctaLabel: 'Şimdi Uye Olun',
      buttonVariant: 'SimdiUyeOlun',
      modalTitle: 'Opinion AI Pro',
      modalCTA: '₺199 karşılığında yükseltin',
    },
  ],
  
  // Promo section text
  PROMO_SECTION: {
    title: 'Üyelik Kodum Var',
    description: 'Promosyon veya hediye kodunu buraya girerek indirimlerden veya özel tekliflerden yararlanın.',
    placeholder: 'Kodunuzu girin',
    buttonText: 'Uygulayın',
  },
  
  // Modal messages
  MODAL_MESSAGES: {
    EMPTY_CODE: {
      variant: 'warning' as const,
      title: 'Uyarı',
      message: 'Lütfen bir promosyon kodu girin.',
    },
    SUCCESS: {
      variant: 'success' as const,
      title: 'Tebrikler!',
      message: 'Promosyon kodu başarıyla uygulandı!',
    },
    INVALID_CODE: {
      variant: 'error' as const,
      title: 'Hata',
      message: 'Geçersiz promosyon kodu. Lütfen tekrar deneyin.',
    },
  },
} as const;

// Backend ready types
export interface PlanData {
  id: string;
  title: string;
  price: string;
  period?: string;
  features: string[];
  excludedFeatures?: string[];
  ctaLabel: string;
  buttonVariant: string;
  isCurrentPlan?: boolean;
  modalTitle?: string;
  modalCTA?: string;
  popular?: boolean;
  discount?: {
    percentage: number;
    originalPrice: string;
  };
}

export interface PromoCodeResult {
  success: boolean;
  discount?: {
    percentage: number;
    amount: number;
  };
  message: string;
  code?: string;
}

export interface PlanAnalytics {
  screen: 'plan';
  action: 'view' | 'select_plan' | 'apply_promo' | 'navigate_back';
  plan_id?: string;
  promo_code?: string;
  timestamp: number;
  user_id?: string;
}

// Mock data for development
export const MOCK_PLAN_DATA: PlanData[] = PLAN_CONSTANTS.PLANS;
