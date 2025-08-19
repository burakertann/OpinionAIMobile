import React from 'react';
import AuthFormScreen from './AuthFormScreen';
import BirHesapOlusturSvg from '../assets/svgs/bir_hesap_olustur.svg';

export default function SignUpScreen() {
  return (
    <AuthFormScreen 
      mode="signup"
      headerSvg={BirHesapOlusturSvg}
    />
  );
}

