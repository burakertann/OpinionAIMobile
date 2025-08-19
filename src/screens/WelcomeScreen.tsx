import React, { useMemo } from 'react';
import { View, KeyboardAvoidingView, Platform, TouchableWithoutFeedback, Keyboard } from 'react-native';

import ScreenWrapper from '../components/common/ScreenWrapper';
import WelcomeHeader from '../components/welcome/WelcomeHeader';
import WelcomeBackgroundElements from '../components/welcome/WelcomeBackgroundElements'; 
import WelcomeMainContent from '../components/welcome/WelcomeMainContent';
import WelcomeBottomSection from '../components/welcome/WelcomeBottomSection';

// Hooks & Logic
import { useWelcomeLogic } from '../hooks/useWelcomeLogic';
import { createWelcomeStyles } from '../styles/welcome.styles';

// Assets
import Background from '../assets/svgs/background.svg';



/**
 * WelcomeScreen - Main coordinator component
 * 
 * Bu component backend entegrasyonu için optimize edilmiştir:
 * 
 * 📊 Data Flow:
 * useWelcomeLogic() → Components → User Actions → Backend APIs
 * 
 * 🔧 Architecture:
 * - Separation of Concerns ✅
 * - Single Responsibility ✅ 
 * - Backend Ready Data ✅
 * - Testable Components ✅
 * - Analytics Ready ✅
 */
export default function WelcomeScreen() {
  // Tüm logic ve data hook'tan gelir
  const welcomeLogic = useWelcomeLogic();
  
  // Responsive styles oluştur
  const styles = useMemo(() => createWelcomeStyles(welcomeLogic.scale), [welcomeLogic.scale]);

  return (
    <ScreenWrapper BackgroundSvg={Background}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={0}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
          <View style={styles.container}>
            {/* Header: Navigation ve logo */}
            <WelcomeHeader 
              onLoginPress={welcomeLogic.goLogin}
              onSignUpPress={welcomeLogic.goSignUp}
              styles={styles}
            />
            
            {/* Background: Dekoratif elementler */}
            <WelcomeBackgroundElements styles={styles} />
            
            {/* Main Content: Logo, gradient texts, chip'ler */}
            <WelcomeMainContent 
              onChipPress={welcomeLogic.handleChipPress}
              styles={styles}
            />
            
            {/* Bottom: Input ve yasal bilgiler */}
            <WelcomeBottomSection
              message={welcomeLogic.message}
              onMessageChange={welcomeLogic.handleMessageChange}
              onSendPress={welcomeLogic.handleSendMessage}
              bannerSegments={welcomeLogic.bannerSegments}
              styles={styles}
            />
          </View>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </ScreenWrapper>
  );
}
