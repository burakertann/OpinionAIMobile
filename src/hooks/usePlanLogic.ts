import { useState, useCallback, useMemo } from 'react';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { AuthParamList } from '../navigation/AuthStack';
import { useUnifiedScale } from '../utils/useUnifiedScale';
import { PLAN_CONSTANTS, type PlanData, type PromoCodeResult, type PlanAnalytics } from '../constants/plan.constants';

type AuthNav = NativeStackNavigationProp<AuthParamList, 'Plan'>;

export function usePlanLogic() {
  const navigation = useNavigation<AuthNav>();
  const scale = useUnifiedScale();
  
  // State management
  const [promoCode, setPromoCode] = useState('');
  const [isModalVisible, setModalVisible] = useState(false);
  const [modalInfo, setModalInfo] = useState({
    variant: 'success' as 'success' | 'warning' | 'error',
    title: '',
    message: '',
  });
  const [showPro, setShowPro] = useState(false);
  const [showPlus, setShowPlus] = useState(false);
  
  // Navigation handlers
  const goBack = useCallback(() => {
    // Analytics: user went back
    trackAnalytics({ action: 'navigate_back' });
    navigation.goBack();
  }, [navigation]);
  
  // Modal management
  const showModal = useCallback((variant: 'success' | 'warning' | 'error', title: string, message: string) => {
    setModalInfo({ variant, title, message });
    setModalVisible(true);
  }, []);
  
  const hideModal = useCallback(() => {
    setModalVisible(false);
  }, []);
  
  // Plan selection handlers
  const selectPlusPlan = useCallback(() => {
    trackAnalytics({ action: 'select_plan', plan_id: 'plus' });
    setShowPro(false);
    setShowPlus(true);
  }, []);
  
  const selectProPlan = useCallback(() => {
    trackAnalytics({ action: 'select_plan', plan_id: 'pro' });
    setShowPro(true);
    setShowPlus(false);
  }, []);
  
  // Subscription handlers
  const subscribeToPlan = useCallback((planType: 'plus' | 'pro') => {
    trackAnalytics({ action: 'subscribe', plan_id: planType });
    
    // Navigate to success screen
    navigation.getParent()?.navigate('Succes', { plan: planType });
    
    // Close modals
    setShowPro(false);
    setShowPlus(false);
  }, [navigation]);
  
  // Promo code validation
  const validatePromoCode = useCallback((code: string): PromoCodeResult => {
    const trimmedCode = code.trim().toUpperCase();
    
    if (trimmedCode === '') {
      return {
        success: false,
        message: PLAN_CONSTANTS.MODAL_MESSAGES.EMPTY_CODE.message,
      };
    }
    
    if (trimmedCode === PLAN_CONSTANTS.PROMO_CODE) {
      return {
        success: true,
        discount: {
          percentage: 20,
          amount: 10, // ₺10 indirim
        },
        message: PLAN_CONSTANTS.MODAL_MESSAGES.SUCCESS.message,
        code: trimmedCode,
      };
    }
    
    return {
      success: false,
      message: PLAN_CONSTANTS.MODAL_MESSAGES.INVALID_CODE.message,
    };
  }, []);
  
  // Promo code application
  const handleApplyCode = useCallback(() => {
    const result = validatePromoCode(promoCode);
    
    trackAnalytics({ 
      action: 'apply_promo', 
      promo_code: promoCode,
    });
    
    if (result.success) {
      showModal('success', 'Tebrikler!', result.message);
    } else {
      const messageType = promoCode.trim() === '' ? 'warning' : 'error';
      showModal(messageType, messageType === 'warning' ? 'Uyarı' : 'Hata', result.message);
    }
  }, [promoCode, validatePromoCode, showModal]);
  
  // Analytics tracking (backend ready)
  const trackAnalytics = useCallback((data: Partial<PlanAnalytics>) => {
    const analyticsPayload: PlanAnalytics = {
      screen: 'plan',
      action: 'view',
      timestamp: Date.now(),
      ...data,
    };
    
    console.log('Plan Analytics:', analyticsPayload);
    
    // TODO: Backend'e gönder
    // PlanAPIService.trackEvent(analyticsPayload);
  }, []);
  
  // Component mount analytics
  useMemo(() => {
    trackAnalytics({ action: 'view' });
  }, [trackAnalytics]);
  
  return {
    // State
    promoCode,
    isModalVisible,
    modalInfo,
    showPro,
    showPlus,
    
    // Setters
    setPromoCode,
    
    // Handlers
    goBack,
    selectPlusPlan,
    selectProPlan,
    subscribeToPlan,
    handleApplyCode,
    hideModal,
    
    // Data
    plans: PLAN_CONSTANTS.PLANS,
    promoSection: PLAN_CONSTANTS.PROMO_SECTION,
    features: PLAN_CONSTANTS.FEATURES,
    
    // Utils
    scale,
    trackAnalytics,
  };
}
