import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import TestButton from '../common/TestButton';
import { useUnifiedScale } from '../../utils/useUnifiedScale';

// Assets
import BubbleIcon from '../../assets/svgs/chat_bubble.svg';
import DownIcon from '../../assets/svgs/arrow_down.svg';

interface WelcomeHeaderProps {
  onLoginPress: () => void;
  onSignUpPress: () => void;
  styles: any;
}

export default function WelcomeHeader({ onLoginPress, onSignUpPress, styles }: WelcomeHeaderProps) {
  return (
    <View style={styles.header}>
      <View style={styles.leftSection}>
        <TouchableOpacity onPress={onSignUpPress} accessibilityLabel="Go to SignUp">
          <BubbleIcon width={24} height={24} />
        </TouchableOpacity>
        
        <View style={styles.centerBox}>
          <Text style={styles.headerTitle}>Chat Opinion</Text>
          <TouchableOpacity onPress={onSignUpPress} accessibilityLabel="Expand menu">
            <DownIcon width={16} height={16} />
          </TouchableOpacity>
        </View>
      </View>
      
      <TestButton
        label="Giriş Yapın"
        variant="Girisyapin"
        onPress={onLoginPress}
      />
    </View>
  );
}
