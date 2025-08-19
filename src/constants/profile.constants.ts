// Profile Screen Constants
export const PROFILE_CONSTANTS = {
  // Profile sections
  SECTIONS: [
    {
      id: 'account',
      title: 'Hesap Bilgileri',
      icon: 'person',
      items: [
        { id: 'name', label: 'Ad Soyad', type: 'text' },
        { id: 'email', label: 'E-posta', type: 'email' },
        { id: 'phone', label: 'Telefon', type: 'phone' },
        { id: 'birthdate', label: 'Doğum Tarihi', type: 'date' },
      ],
    },
    {
      id: 'subscription',
      title: 'Abonelik',
      icon: 'star',
      items: [
        { id: 'current_plan', label: 'Mevcut Plan', type: 'display' },
        { id: 'expires_at', label: 'Bitiş Tarihi', type: 'display' },
        { id: 'upgrade', label: 'Planı Yükselt', type: 'action' },
      ],
    },
    {
      id: 'preferences',
      title: 'Tercihler',
      icon: 'settings',
      items: [
        { id: 'notifications', label: 'Bildirimler', type: 'toggle' },
        { id: 'dark_mode', label: 'Karanlık Mod', type: 'toggle' },
        { id: 'language', label: 'Dil', type: 'select' },
      ],
    },
    {
      id: 'support',
      title: 'Destek',
      icon: 'help',
      items: [
        { id: 'help', label: 'Yardım Merkezi', type: 'action' },
        { id: 'contact', label: 'İletişim', type: 'action' },
        { id: 'feedback', label: 'Geri Bildirim', type: 'action' },
      ],
    },
    {
      id: 'legal',
      title: 'Yasal',
      icon: 'document',
      items: [
        { id: 'privacy', label: 'Gizlilik Politikası', type: 'action' },
        { id: 'terms', label: 'Kullanım Şartları', type: 'action' },
        { id: 'cookies', label: 'Çerez Politikası', type: 'action' },
      ],
    },
  ],
  
  // Profile stats (backend'den gelecek)
  STATS: {
    total_cases: 0,
    resolved_cases: 0,
    messages_sent: 0,
    member_since: '',
  },
  
  // Actions
  ACTIONS: {
    LOGOUT: 'logout',
    DELETE_ACCOUNT: 'delete_account',
    EXPORT_DATA: 'export_data',
  },
} as const;

// Backend ready types
export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone?: string;
  birthdate?: string;
  avatar_url?: string;
  subscription: {
    plan: 'free' | 'plus' | 'pro';
    expires_at?: string;
    is_active: boolean;
  };
  preferences: {
    notifications_enabled: boolean;
    dark_mode_enabled: boolean;
    language: string;
  };
  stats: {
    total_cases: number;
    resolved_cases: number;
    messages_sent: number;
    member_since: string;
  };
}

export interface ProfileUpdateRequest {
  field: string;
  value: any;
  user_id?: string;
}

export interface ProfileAnalytics {
  screen: 'profile';
  action: 'view' | 'edit' | 'toggle_setting' | 'navigate' | 'logout';
  field?: string;
  value?: any;
  timestamp: number;
  user_id?: string;
}
