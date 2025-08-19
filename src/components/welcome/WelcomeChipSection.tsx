import React from 'react';
import { View } from 'react-native';
import Chip from '../Chip';
import { WELCOME_CONSTANTS } from '../../constants/welcome.constants';

interface WelcomeChipSectionProps {
  onChipPress: (chipLabel: string) => void;
  styles: any;
}

export default function WelcomeChipSection({ onChipPress, styles }: WelcomeChipSectionProps) {
  const { HEADER_CHIPS, FOOTER_CHIPS } = WELCOME_CONSTANTS;
  
  return (
    <View style={styles.chipsContainer}>
      {/* Top Row Chips */}
      <View style={styles.topChips}>
        {HEADER_CHIPS.map((label) => (
          <Chip 
            key={label} 
            label={label} 
            onPress={() => onChipPress(label)}
          />
        ))}
      </View>
      
      {/* Bottom Row Chips */}
      <View style={styles.bottomChips}>
        {FOOTER_CHIPS.map((label) => (
          <Chip
            key={label}
            label={label}
            style={styles.footerChip}
            onPress={() => onChipPress(label)}
          />
        ))}
      </View>
    </View>
  );
}
