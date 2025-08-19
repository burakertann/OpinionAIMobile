import React from 'react';
import { View } from 'react-native';
import TestButton from '../common/TestButton';

interface ProfileActionsProps {
  onLogout: () => void;
  onDeleteAccount: () => void;
  onExportData: () => void;
  styles: any;
}

export default function ProfileActions({
  onLogout,
  onDeleteAccount,
  onExportData,
  styles,
}: ProfileActionsProps) {
  return (
    <View style={styles.actionsContainer}>
      {/* Export Data */}
      <TestButton
        label="Verilerimi İndir"
        variant="Uyelik"
        onPress={onExportData}
      />
      
      {/* Logout */}
      <TestButton
        label="Çıkış Yap"
        variant="SoftButton"
        onPress={onLogout}
      />
      
      {/* Delete Account */}
      <TestButton
        label="Hesabı Sil"
        variant="IptalButton"
        onPress={onDeleteAccount}
      />
    </View>
  );
}
