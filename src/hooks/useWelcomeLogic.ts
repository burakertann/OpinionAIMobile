import { useState, useCallback, useMemo } from 'react';
import { Linking } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useUnifiedScale } from '../utils/useUnifiedScale';
import { WELCOME_CONSTANTS, type WelcomeBannerSegment } from '../constants/welcome.constants';

export function useWelcomeLogic() {
  const navigation = useNavigation<any>();
  const insets = useSafeAreaInsets();
  const scale = useUnifiedScale();
  
  // State management
  const [message, setMessage] = useState('');

  // Navigation handlers
  const goSignUp = useCallback(() => {
    navigation.navigate('SignUp');
  }, [navigation]);

  const goLogin = useCallback(() => {
    navigation.navigate('Login');
  }, [navigation]);

  // Banner segments with interactive links
  const bannerSegments = useMemo((): WelcomeBannerSegment[] => {
    return WELCOME_CONSTANTS.BANNER_SEGMENTS.map(segment => ({
      ...segment,
      onPress: 'url' in segment && segment.url ? () => Linking.openURL(segment.url!) : undefined,
    }));
  }, []);

  // Chip interaction handler
  const handleChipPress = useCallback((chipLabel: string) => {
    console.log(`Chip pressed: ${chipLabel}`);
    // TODO: Backend'de chip analytics için
    // Analytics.track('chip_pressed', { label: chipLabel });
    goSignUp();
  }, [goSignUp]);

  // Message input handlers
  const handleMessageChange = useCallback((text: string) => {
    setMessage(text);
    // TODO: Backend'de input analytics için
    // Analytics.track('input_changed', { length: text.length });
  }, []);

  const handleSendMessage = useCallback(() => {
    if (message.trim()) {
      console.log(`Message to send: ${message}`);
      // TODO: Backend'de message handling
      // await sendMessage(message);
      goSignUp();
    }
  }, [message, goSignUp]);

  // Analytics ve Backend ready data
  const analyticsData = useMemo(() => ({
    screen: 'welcome',
    timestamp: Date.now(),
    userAgent: 'mobile',
    messageLength: message.length,
    hasMessage: message.trim().length > 0,
  }), [message]);

  return {
    // State
    message,
    bannerSegments,
    analyticsData,
    
    // Scale ve layout helpers
    scale,
    insets,
    
    // Handlers
    goSignUp,
    goLogin,
    handleChipPress,
    handleMessageChange,
    handleSendMessage,
    
    // Data structures (backend ready)
    headerChips: WELCOME_CONSTANTS.HEADER_CHIPS,
    footerChips: WELCOME_CONSTANTS.FOOTER_CHIPS,
    gradientConfig: WELCOME_CONSTANTS.GRADIENT_TEXTS,
    layoutConfig: WELCOME_CONSTANTS.LAYOUT,
    logoConfig: WELCOME_CONSTANTS.LOGOS,
  };
}
