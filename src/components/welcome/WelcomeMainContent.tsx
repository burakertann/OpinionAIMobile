import React from 'react';
import { View } from 'react-native';
import GradientText from '../GradientText';
import OpinionLogo from '../../assets/svgs/opinion_white_logo.svg';
import { useUnifiedScale } from '../../utils/useUnifiedScale';
import { WELCOME_CONSTANTS } from '../../constants/welcome.constants';
import WelcomeChipSection from './WelcomeChipSection';

interface WelcomeMainContentProps {
  onChipPress: (chipLabel: string) => void;
  styles: any;
}

export default function WelcomeMainContent({ onChipPress, styles }: WelcomeMainContentProps) {
  const { s, vs } = useUnifiedScale();
  const { GRADIENT_TEXTS, LOGOS } = WELCOME_CONSTANTS;
  
  return (
    <View style={styles.mainContent}>
      <View style={styles.contentWrapper}>
        <View style={styles.logoSection}>
          {/* Main Logo */}
          <OpinionLogo 
            width={s(LOGOS.opinion.width)} 
            height={vs(LOGOS.opinion.height)} 
          />
          
          {/* Gradient Texts */}
          <View style={styles.gradientTexts}>
            <GradientText
              text={GRADIENT_TEXTS.primary.text}
              colors={GRADIENT_TEXTS.primary.colors}
              start={GRADIENT_TEXTS.primary.start}
              end={GRADIENT_TEXTS.primary.end}
              style={styles.gradientText1}
            />
            <GradientText
              text={GRADIENT_TEXTS.secondary.text}
              colors={GRADIENT_TEXTS.secondary.colors}
              locations={GRADIENT_TEXTS.secondary.locations}
              start={GRADIENT_TEXTS.secondary.start}
              end={GRADIENT_TEXTS.secondary.end}
              style={styles.gradientText2}
            />
          </View>
        </View>
        
        {/* Chip Section */}
        <WelcomeChipSection onChipPress={onChipPress} styles={styles} />
      </View>
    </View>
  );
}
