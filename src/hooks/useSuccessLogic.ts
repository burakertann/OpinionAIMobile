import { useState, useCallback, useEffect, useMemo, useRef } from 'react';
import { useNavigation, StackActions } from '@react-navigation/native';
import { useRoute, type RouteProp } from '@react-navigation/native';
import type { AuthParamList } from '../navigation/AuthStack';
import { useUnifiedScale } from '../utils/useUnifiedScale';
import { SUCCESS_CONSTANTS, type SuccessConfig, type SuccessAnalytics } from '../constants/success.constants';

export function useSuccessLogic() {
  const navigation = useNavigation<any>();
  const route = useRoute<RouteProp<AuthParamList, 'SuccesScreen'>>();
  const scale = useUnifiedScale();
  
  // Screen lifecycle tracking
  const screenStartTime = useRef(Date.now());
  const [countdown, setCountdown] = useState<number>(0);
  const countdownInterval = useRef<NodeJS.Timeout>();
  
  // Success configuration
  const planType = route.params?.plan ?? 'default';
  const successConfig = useMemo((): SuccessConfig => {
    const baseConfig = SUCCESS_CONSTANTS.CONFIGURATIONS[planType] || SUCCESS_CONSTANTS.CONFIGURATIONS.default;
    
    return {
      type: planType,
      navigationTarget: SUCCESS_CONSTANTS.NAVIGATION_TARGETS[planType] || SUCCESS_CONSTANTS.NAVIGATION_TARGETS.default,
      ...baseConfig,
    };
  }, [planType]);
  
  // Auto advance countdown
  useEffect(() => {
    if (successConfig.autoAdvanceDelay > 0) {
      setCountdown(Math.ceil(successConfig.autoAdvanceDelay / 1000));
      
      countdownInterval.current = setInterval(() => {
        setCountdown(prev => {
          if (prev <= 1) {
            handleAutoAdvance();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      
      return () => {
        if (countdownInterval.current) {
          clearInterval(countdownInterval.current);
        }
      };
    }
  }, [successConfig.autoAdvanceDelay]);
  
  // Navigation handlers
  const handleAdvance = useCallback(() => {
    const timeSpent = Date.now() - screenStartTime.current;
    
    trackAnalytics({ 
      action: 'advance', 
      time_spent: timeSpent,
    });
    
    // Navigate based on success type
    if (successConfig.navigationTarget === 'App') {
      navigation.dispatch(StackActions.replace('App'));
    } else {
      navigation.navigate(successConfig.navigationTarget);
    }
  }, [navigation, successConfig.navigationTarget]);
  
  const handleAutoAdvance = useCallback(() => {
    const timeSpent = Date.now() - screenStartTime.current;
    
    trackAnalytics({ 
      action: 'auto_advance', 
      time_spent: timeSpent,
    });
    
    handleAdvance();
  }, [handleAdvance]);
  
  const handleDismiss = useCallback(() => {
    const timeSpent = Date.now() - screenStartTime.current;
    
    trackAnalytics({ 
      action: 'dismiss', 
      time_spent: timeSpent,
    });
    
    // Cancel auto advance
    if (countdownInterval.current) {
      clearInterval(countdownInterval.current);
    }
    
    navigation.goBack();
  }, [navigation]);
  
  // Analytics tracking
  const trackAnalytics = useCallback((data: Partial<SuccessAnalytics>) => {
    const analyticsPayload: SuccessAnalytics = {
      screen: 'success',
      action: 'view',
      success_type: successConfig.type,
      plan_type: planType !== 'default' ? planType : undefined,
      timestamp: Date.now(),
      ...data,
    };
    
    console.log('Success Analytics:', analyticsPayload);
    
    // TODO: Backend'e gönder
    // SuccessAPIService.trackEvent(analyticsPayload);
  }, [successConfig.type, planType]);
  
  // Screen view tracking
  useMemo(() => {
    trackAnalytics({ action: 'view' });
  }, [trackAnalytics]);
  
  // Confetti configuration
  const confettiConfig = useMemo(() => {
    if (successConfig.confetti) {
      return SUCCESS_CONSTANTS.ANIMATIONS.confetti;
    }
    return null;
  }, [successConfig.confetti]);
  
  return {
    // Configuration
    successConfig,
    confettiConfig,
    countdown,
    
    // Handlers
    handleAdvance,
    handleDismiss,
    
    // Screen metadata
    planType,
    timeSpent: () => Date.now() - screenStartTime.current,
    
    // Utils
    scale,
    trackAnalytics,
  };
}
