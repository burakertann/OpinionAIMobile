import React from 'react';
import RingsLogo from '../../assets/svgs/RingLogo.svg';

interface WelcomeBackgroundElementsProps {
  styles: any;
}

export default function WelcomeBackgroundElements({ styles }: WelcomeBackgroundElementsProps) {
  return (
    <RingsLogo 
      style={styles.backgroundRings}
      accessibilityLabel="Background decoration"
      pointerEvents="none"
    />
  );
}
