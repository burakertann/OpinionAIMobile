import React from 'react';
import AuthFormScreen from './AuthFormScreen';
import TextSVG from '../assets/svgs/text2.svg';

export default function LoginScreen() {
  return (
    <AuthFormScreen 
      mode="login"
      headerSvg={TextSVG}
    />
  );
}

