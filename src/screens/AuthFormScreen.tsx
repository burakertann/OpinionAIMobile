import React, { useState } from 'react';
import { View, ScrollView, KeyboardAvoidingView, Platform, TouchableWithoutFeedback, Keyboard, Linking } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation, StackActions } from '@react-navigation/native';

import ScreenWrapper from '../components/common/ScreenWrapper';
import OpinionLogo from '../assets/svgs/opinion_purple_logo.svg';
import InputArea from '../components/common/InputArea';
import CheckRow from '../components/common/CheckRow';
import TestButton from '../components/common/TestButton';
import Yada from '../assets/svgs/yada.svg';
import { useUnifiedScale } from '../utils/useUnifiedScale';

// Icons
import PersonOutline from '../assets/svgs/person_outline.svg';
import PhoneIcon from '../assets/svgs/phone.svg';
import MailOutline from '../assets/svgs/mail_outline.svg';
import LockOutline from '../assets/svgs/lock_outline.svg';
import EyeIcon from '../assets/svgs/eye_icon.svg';

type AuthMode = 'signup' | 'login';

interface AuthFormScreenProps {
  mode: AuthMode;
  headerSvg?: React.ComponentType<any>;
}

interface FormData {
  name?: string;
  phone?: string;
  email: string;
  password: string;
  kvkk: boolean;
  etk: boolean;
}

const INITIAL_FORM_DATA: FormData = {
  name: '',
  phone: '',
  email: '',
  password: '',
  kvkk: false,
  etk: false,
};

export default function AuthFormScreen({ mode, headerSvg: HeaderSvg }: AuthFormScreenProps) {
  const insets = useSafeAreaInsets();
  const { s, vs } = useUnifiedScale();
  const navigation = useNavigation<any>();
  
  const [formData, setFormData] = useState<FormData>(INITIAL_FORM_DATA);

  const isSignUp = mode === 'signup';
  const requiredFields = isSignUp 
    ? ['name', 'phone', 'email', 'password', 'kvkk', 'etk']
    : ['email', 'password', 'kvkk', 'etk'];
  
  const canSubmit = requiredFields.every(field => {
    const value = formData[field as keyof FormData];
    return typeof value === 'boolean' ? value : Boolean(value?.toString().trim());
  });

  const updateForm = (field: keyof FormData, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = () => {
    // Mock authentication
    if (formData.email === "1" && formData.password === "1") {
      navigation.getParent()?.dispatch(StackActions.replace('App'));
    } else {
      // Handle real authentication here
      navigation.navigate(isSignUp ? 'Login' : 'SignUp');
    }
  };

  const navigateToOtherMode = () => {
    navigation.navigate(isSignUp ? 'Login' : 'SignUp');
  };

  const navigateToPlan = () => {
    navigation.navigate('Plan');
  };

  return (
    <ScreenWrapper bgColor="#FFFFFF">
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={0}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
          <ScrollView
            contentContainerStyle={{ paddingBottom: vs(32) + insets.bottom }}
            keyboardShouldPersistTaps="handled"
            keyboardDismissMode="on-drag"
          >
            {/* Logo */}
            <View style={{ paddingTop: vs(32), paddingHorizontal: s(147), alignItems: 'center' }}>
              <OpinionLogo width="100%" />
            </View>

            {/* Header SVG */}
            {HeaderSvg && (
              <View style={{ paddingTop: vs(24), paddingHorizontal: s(46.5), alignItems: 'center' }}>
                <HeaderSvg width="100%" />
              </View>
            )}

            {/* Form Fields */}
            <View style={{ paddingHorizontal: s(20), paddingTop: vs(16), gap: vs(16) }}>
              {isSignUp && (
                <>
                  <InputArea
                    placeholder="İsim-Soyisim"
                    value={formData.name || ''}
                    onChangeText={(value) => updateForm('name', value)}
                    icon={PersonOutline}
                    style={inputStyle}
                  />
                  <InputArea
                    placeholder="Telefon"
                    value={formData.phone || ''}
                    onChangeText={(value) => updateForm('phone', value)}
                    icon={PhoneIcon}
                    style={inputStyle}
                  />
                </>
              )}
              
              <InputArea
                placeholder="E-posta"
                value={formData.email}
                onChangeText={(value) => updateForm('email', value)}
                icon={MailOutline}
                style={inputStyle}
              />
              
              <InputArea
                placeholder="Şifre"
                value={formData.password}
                onChangeText={(value) => updateForm('password', value)}
                icon={LockOutline}
                style={inputStyle}
                secureTextEntry
                EyeOn={EyeIcon}
                EyeOff={EyeIcon}
                showPasswordToggle
              />
            </View>

            {/* Checkboxes */}
            <View style={{ paddingHorizontal: s(18), paddingTop: vs(16), paddingLeft: s(85) }}>
              <CheckRow
                checked={formData.kvkk}
                onToggle={() => updateForm('kvkk', !formData.kvkk)}
                linkText="KVKK metnini"
                suffix=" okudum, anladım."
                onPressLink={() => Linking.openURL('https://opinionmina.com/')}
              />
              <CheckRow
                checked={formData.etk}
                onToggle={() => updateForm('etk', !formData.etk)}
                linkText="ETK metnini"
                suffix=" okudum, anladım."
                onPressLink={() => Linking.openURL('https://opinionmina.com/')}
              />
            </View>

            {/* Submit Button */}
            <View style={{ paddingTop: vs(18), paddingHorizontal: s(24) }}>
              <TestButton
                label={isSignUp ? "Kayıt Olun" : "Giriş Yapın"}
                variant="KayitOlun"
                onPress={handleSubmit}
                disabled={!canSubmit}
              />
            </View>

            {/* Separator */}
            <View style={{ paddingTop: vs(18), paddingHorizontal: s(24), alignItems: 'center' }}>
              <Yada width="100%" />
            </View>

            {/* Alternative Action */}
            <View style={{ paddingTop: vs(20.52), paddingHorizontal: s(0), paddingLeft: s(70.5) }}>
              <CheckRow
                showBox={false}
                prefix={isSignUp ? "Zaten bir hesabınız var mı? " : "Hesabınız yok mu ?"}
                linkText={isSignUp ? "Giriş Yapın" : "Kaydolun"}
                suffix=""
                onPressLink={navigateToOtherMode}
                checked={false}
              />
            </View>

            {/* Plan Button */}
            <View style={{ paddingTop: vs(20), paddingHorizontal: s(24) }}>
              <TestButton
                label="Üyelik Planlarına Göz Atın"
                variant="Uyelik"
                onPress={navigateToPlan}
              />
            </View>
          </ScrollView>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </ScreenWrapper>
  );
}

const inputStyle = {
  width: '100%',
  height: 52,
  paddingLeft: 23,
  paddingRight: 16,
};
