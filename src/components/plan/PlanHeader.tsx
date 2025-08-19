import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import BackIcon from '../../assets/svgs/backArrow.svg';

interface PlanHeaderProps {
  onBackPress: () => void;
  styles: any;
}

export default function PlanHeader({ onBackPress, styles }: PlanHeaderProps) {
  return (
    <View style={styles.header}>
      <TouchableOpacity 
        onPress={onBackPress}
        accessibilityLabel="Go back"
        accessibilityRole="button"
      >
        <BackIcon width={24} height={24} />
      </TouchableOpacity>
      <Text style={styles.headerTitle}>Üyelik Planları</Text>
    </View>
  );
}
