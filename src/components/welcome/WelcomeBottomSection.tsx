import React from 'react';
import { View } from 'react-native';
import InputBar from '../common/InputBar';
import InfoBanner from '../InfoBanner';
import type { WelcomeBannerSegment } from '../../constants/welcome.constants';

interface WelcomeBottomSectionProps {
  message: string;
  onMessageChange: (text: string) => void;
  onSendPress: () => void;
  bannerSegments: WelcomeBannerSegment[];
  styles: any;
}

export default function WelcomeBottomSection({
  message,
  onMessageChange,
  onSendPress,
  bannerSegments,
  styles,
}: WelcomeBottomSectionProps) {
  return (
    <View style={styles.bottomSection}>
      {/* Message Input */}
      <InputBar
        value={message}
        onChangeText={onMessageChange}
        onSend={onSendPress}
        placeholder="Mesajınızı veya vakayı yazın..."
      />
      
      {/* Legal Info Banner */}
      <InfoBanner
        segments={bannerSegments}
        containerStyle={styles.infoBanner}
      />
    </View>
  );
}
