import React from 'react';
import { View, Text } from 'react-native';
import BasicModal from '../ModalPopUp/ModalPopUp';
import type { SuccessConfig } from '../../constants/success.constants';
import TickLogo from '../../assets/svgs/TickLogo.svg';

interface SuccessModalProps {
  visible: boolean;
  config: SuccessConfig;
  countdown: number;
  onAdvance: () => void;
  onDismiss?: () => void;
}

export default function SuccessModal({ 
  visible, 
  config, 
  countdown, 
  onAdvance, 
  onDismiss 
}: SuccessModalProps) {
  
  // Dynamic primary label with countdown
  const primaryLabel = countdown > 0 
    ? `${config.primaryLabel} (${countdown}s)`
    : config.primaryLabel;
  
  return (
    <BasicModal
      visible={visible}
      title={config.title}
      message={config.message}
      primaryLabel={primaryLabel}
      LogoSvg={TickLogo}
      onPrimary={onAdvance}
      onClose={onDismiss}
      backdropClosable={false} // Prevent accidental dismissal
      features={config.features} // Plan özellikleri gösterilir
    />
  );
}
