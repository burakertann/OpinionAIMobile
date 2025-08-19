import { useState, useCallback, useMemo } from 'react';
import { Alert, Linking } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useUnifiedScale } from '../utils/useUnifiedScale';
import { PROFILE_CONSTANTS, type UserProfile, type ProfileAnalytics } from '../constants/profile.constants';

// Mock user data (backend'den gelecek)
const MOCK_USER: UserProfile = {
  id: 'user_123',
  name: 'Dr. Ahmet Yılmaz',
  email: 'ahmet.yilmaz@example.com',
  phone: '+90 555 123 45 67',
  birthdate: '1985-06-15',
  subscription: {
    plan: 'free',
    is_active: true,
  },
  preferences: {
    notifications_enabled: true,
    dark_mode_enabled: false,
    language: 'tr',
  },
  stats: {
    total_cases: 12,
    resolved_cases: 8,
    messages_sent: 45,
    member_since: '2024-01-15',
  },
};

export function useProfileLogic() {
  const navigation = useNavigation<any>();
  const scale = useUnifiedScale();
  
  // User profile state
  const [userProfile, setUserProfile] = useState<UserProfile>(MOCK_USER);
  const [isEditing, setIsEditing] = useState(false);
  
  // Section management
  const [expandedSections, setExpandedSections] = useState<string[]>(['account']);
  
  // Profile update handler
  const updateProfile = useCallback((field: string, value: any) => {
    setUserProfile(prev => {
      const updated = { ...prev };
      
      // Nested field update (preferences.notifications_enabled gibi)
      if (field.includes('.')) {
        const [section, key] = field.split('.');
        (updated as any)[section] = {
          ...(updated as any)[section],
          [key]: value,
        };
      } else {
        (updated as any)[field] = value;
      }
      
      return updated;
    });
    
    trackAnalytics({ action: 'edit', field, value });
    
    // TODO: Backend'e gönder
    // ProfileAPIService.updateProfile({ field, value });
  }, []);
  
  // Section toggle
  const toggleSection = useCallback((sectionId: string) => {
    setExpandedSections(prev => 
      prev.includes(sectionId)
        ? prev.filter(id => id !== sectionId)
        : [...prev, sectionId]
    );
  }, []);
  
  // Navigation handlers
  const navigateToSettings = useCallback(() => {
    navigation.navigate('SettingsTabs');
  }, [navigation]);
  
  const navigateToPlan = useCallback(() => {
    const parent = navigation.getParent();
    parent?.navigate('PlanTab');
  }, [navigation]);
  
  // Action handlers
  const handleLogout = useCallback(() => {
    Alert.alert(
      'Çıkış Yap',
      'Hesabınızdan çıkmak istediğinizden emin misiniz?',
      [
        { text: 'İptal', style: 'cancel' },
        {
          text: 'Çıkış Yap',
          style: 'destructive',
          onPress: () => {
            trackAnalytics({ action: 'logout' });
            // TODO: Logout logic
            navigation.reset({
              index: 0,
              routes: [{ name: 'Auth' }],
            });
          },
        },
      ]
    );
  }, [navigation]);
  
  const handleDeleteAccount = useCallback(() => {
    Alert.alert(
      'Hesabı Sil',
      'Bu işlem geri alınamaz. Tüm verileriniz silinecektir.',
      [
        { text: 'İptal', style: 'cancel' },
        {
          text: 'Sil',
          style: 'destructive',
          onPress: () => {
            // TODO: Delete account logic
            console.log('Account deletion requested');
          },
        },
      ]
    );
  }, []);
  
  const handleExportData = useCallback(() => {
    Alert.alert(
      'Veri Dışa Aktar',
      'Verileriniz e-posta adresinize gönderilecektir.',
      [
        { text: 'İptal', style: 'cancel' },
        {
          text: 'Gönder',
          onPress: () => {
            // TODO: Export data logic
            console.log('Data export requested');
          },
        },
      ]
    );
  }, []);
  
  const openExternalLink = useCallback((url: string) => {
    Linking.openURL(url);
  }, []);
  
  // Analytics tracking
  const trackAnalytics = useCallback((data: Partial<ProfileAnalytics>) => {
    const analyticsPayload: ProfileAnalytics = {
      screen: 'profile',
      action: 'view',
      timestamp: Date.now(),
      user_id: userProfile.id,
      ...data,
    };
    
    console.log('Profile Analytics:', analyticsPayload);
    
    // TODO: Backend'e gönder
    // ProfileAPIService.trackEvent(analyticsPayload);
  }, [userProfile.id]);
  
  // Screen mount analytics
  useMemo(() => {
    trackAnalytics({ action: 'view' });
  }, [trackAnalytics]);
  
  return {
    // Data
    userProfile,
    isEditing,
    expandedSections,
    sections: PROFILE_CONSTANTS.SECTIONS,
    
    // Handlers
    updateProfile,
    toggleSection,
    setIsEditing,
    navigateToSettings,
    navigateToPlan,
    handleLogout,
    handleDeleteAccount,
    handleExportData,
    openExternalLink,
    
    // Utils
    scale,
    trackAnalytics,
  };
}
