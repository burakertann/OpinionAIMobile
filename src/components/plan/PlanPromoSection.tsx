import React from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';

interface PlanPromoSectionProps {
  promoCode: string;
  onPromoCodeChange: (code: string) => void;
  onApplyCode: () => void;
  promoSection: {
    title: string;
    description: string;
    placeholder: string;
    buttonText: string;
  };
  styles: any;
}

export default function PlanPromoSection({
  promoCode,
  onPromoCodeChange,
  onApplyCode,
  promoSection,
  styles,
}: PlanPromoSectionProps) {
  return (
    <View style={styles.promoContainer}>
      <Text style={styles.promoTitle}>{promoSection.title}</Text>
      
      <Text style={styles.promoDescription}>
        {promoSection.description}
      </Text>
      
      <TextInput
        style={styles.promoInput}
        placeholder={promoSection.placeholder}
        placeholderTextColor="#9CA3AF"
        value={promoCode}
        onChangeText={onPromoCodeChange}
        accessibilityLabel="Promotion code input"
        autoCapitalize="characters"
        autoComplete="off"
        autoCorrect={false}
      />
      
      <TouchableOpacity 
        style={styles.promoButton} 
        onPress={onApplyCode}
        accessibilityLabel="Apply promotion code"
        accessibilityRole="button"
      >
        <Text style={styles.promoButtonText}>{promoSection.buttonText}</Text>
      </TouchableOpacity>
    </View>
  );
}
