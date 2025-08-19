// Success Screen Constants
export const SUCCESS_CONSTANTS = {
  // Success types ve configurations
  CONFIGURATIONS: {
    plus: {
      title: 'Tebrikler!',
      message: 'Opinion AI Plus\'a hoş geldiniz! Birçok gelişmiş özellikle hazırsınız.',
      primaryLabel: 'Keşfetmeye Başlayın',
      features: [
        'Gelişmiş AI Modelleri',
        'Öncelikli Destek',  
        'Özel Entegrasyonlar',
        'Detaylı Analitikler',
      ],
      confetti: true,
      autoAdvanceDelay: 3000, // 3 saniye sonra otomatik geçiş
    },
    pro: {
      title: 'Tebrikler!',
      message: 'Opinion AI Pro\'ya hoş geldiniz! Artık tüm gelişmiş özelliklere erişebilirsiniz.',
      primaryLabel: 'Keşfetmeye Başlayın',
      features: [
        'Tüm Premium Özellikler',
        '7/24 Öncelikli Destek',
        'API Erişimi',
        'Özel Entegrasyonlar',
        'Gelişmiş Analitikler',
      ],
      confetti: true,
      autoAdvanceDelay: 5000, // 5 saniye sonra otomatik geçiş
    },
    default: {
      title: 'Başarılı!',
      message: 'İşleminiz başarıyla tamamlandı.',
      primaryLabel: 'Devam Et',
      confetti: false,
      autoAdvanceDelay: 2000,
    },
  },
  
  // Animation configurations
  ANIMATIONS: {
    modalEntrance: {
      duration: 800,
      easing: 'easeOutBack',
    },
    confetti: {
      particleCount: 50,
      duration: 3000,
      colors: ['#68108A', '#7B1FA2', '#9C27B0', '#E1BEE7'],
    },
    autoAdvance: {
      showCountdown: true,
      countdownFormat: 'Otomatik geçiş: {seconds}s',
    },
  },
  
  // Navigation targets
  NAVIGATION_TARGETS: {
    plus: 'App', // Ana uygulama
    pro: 'App',  // Ana uygulama
    default: 'Auth', // Geri auth'a
  },
} as const;

// Backend ready types
export interface SuccessConfig {
  type: 'plus' | 'pro' | 'default';
  title: string;
  message: string;
  primaryLabel: string;
  features?: string[];
  confetti: boolean;
  autoAdvanceDelay: number;
  navigationTarget: string;
}

export interface SuccessAnalytics {
  screen: 'success';
  action: 'view' | 'advance' | 'auto_advance' | 'dismiss';
  success_type: string;
  plan_type?: string;
  time_spent?: number; // ms
  timestamp: number;
  user_id?: string;
}

export interface SuccessAPIPayload {
  success_type: string;
  plan_type?: string;
  subscription_id?: string;
  user_id?: string;
  timestamp: number;
}
