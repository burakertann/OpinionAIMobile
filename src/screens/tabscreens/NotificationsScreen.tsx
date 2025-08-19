import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import ScreenWrapper from '../../components/common/ScreenWrapper';
import SettingRow from '../../components/common/SettingRow'; 

const NotificationsScreen = () => {
  
  const [epostaEnabled, setEpostaEnabled] = useState(true);
  const [uygulamaEnabled, setUygulamaEnabled] = useState(true);
  const [smsEnabled, setSmsEnabled] = useState(false);

  const handleSave = () => { console.log('Kaydedildi'); alert('Ayarlarınız kaydedildi.'); };
  const handleCancel = () => { console.log('İptal edildi.'); };

  return (
      <View style={styles.mainContainer}>
        <ScrollView
         
          contentContainerStyle={styles.scrollViewContent}
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.headerTitle}>Bildirim Ayarları</Text>
          <SettingRow
            title="E-posta Bildirimleri"
            description="Önemli güncellemeler, duyurular ve vaka bildirimleri için e-posta bildirimlerini etkinleştirin."
            isEnabled={epostaEnabled}
            onToggle={() => setEpostaEnabled(p => !p)}
          />
          <SettingRow
            title="Uygulama İçi Bildirimler"
            description="Uygulama içinde önemli olaylar ve güncellemeler hakkında bildirimler alın."
            isEnabled={uygulamaEnabled}
            onToggle={() => setUygulamaEnabled(p => !p)}
          />
          <SettingRow
            title="SMS Bildirimleri"
            description="Yeni vaka oluşturulduğunda veya önemli güncellemelerde SMS bildirimleri alın."
            isEnabled={smsEnabled}
            onToggle={() => setSmsEnabled(p => !p)}
          />
        </ScrollView>

       
        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.cancelButton} onPress={handleCancel}>
            <Text style={styles.cancelButtonText}>İptal</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
            <Text style={styles.saveButtonText}>Değişiklikleri Kaydet</Text>
          </TouchableOpacity>
        </View>
      </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: { flex: 1, backgroundColor: 'white'},
  scrollViewContent: { paddingHorizontal: 24, paddingBottom: 120,marginTop : 15 },
  headerTitle: { fontSize: 20, fontWeight: '700', marginTop: 0, marginBottom: 10 },
  buttonContainer: {
    flexDirection: 'row',
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 24,
    paddingVertical: 20,
    backgroundColor: 'white',
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
    justifyContent: 'center', 
  },
  cancelButton: {
    backgroundColor: '#F3F4F6',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 9,
    marginRight: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1F2937',
  },
  saveButton: {
    backgroundColor: '#68108A',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: "#68108A",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 7,
    elevation: 10,
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default NotificationsScreen;