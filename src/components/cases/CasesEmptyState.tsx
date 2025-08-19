import React from 'react';
import { View, Text } from 'react-native';
import TestButton from '../common/TestButton';
import { useNavigation } from '@react-navigation/native';

interface CasesEmptyStateProps {
  title: string;
  description: string;
  buttonText: string;
  isEmpty: boolean; // Filtered sonucu boş
  hasNoData: boolean; // Hiç data yok
  styles: any;
}

export default function CasesEmptyState({
  title,
  description,
  buttonText,
  isEmpty,
  hasNoData,
  styles,
}: CasesEmptyStateProps) {
  const navigation = useNavigation<any>();
  
  const handleGoToChat = () => {
    const tabs = navigation.getParent();
    tabs?.navigate('ChatTab');
  };
  
  const emptyTitle = hasNoData 
    ? "İlk Vakanızı Oluşturun" 
    : "Aradığınız Vaka Bulunamadı";
    
  const emptyDescription = hasNoData
    ? "Chat ekranında AI ile sohbet ederek ilk vakanızı oluşturabilirsiniz."
    : "Farklı filtreler deneyebilir veya yeni bir vaka oluşturabilirsiniz.";
  
  return (
    <View style={styles.emptyStateContainer}>
      <View style={styles.emptyStateContent}>
        {/* Icon/Illustration space */}
        <View style={styles.emptyStateIcon}>
          {/* TODO: Empty state icon/illustration */}
        </View>
        
        <Text style={styles.emptyStateTitle}>{emptyTitle}</Text>
        <Text style={styles.emptyStateDescription}>{emptyDescription}</Text>
        
        <TestButton
          label={hasNoData ? "Chat'e Git" : "Yeni Vaka Oluştur"}
          variant="KayitOlun"
          onPress={handleGoToChat}
        />
        
        {/* Filter suggestions for empty search */}
        {isEmpty && !hasNoData && (
          <Text style={styles.emptySuggestion}>
            Filtreleri sıfırlayarak tüm vakaları görüntüleyebilirsiniz.
          </Text>
        )}
      </View>
    </View>
  );
}