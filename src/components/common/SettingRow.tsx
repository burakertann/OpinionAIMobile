import React from 'react';
import { View, Text, Switch, StyleSheet } from 'react-native';


type SettingRowProps = {
  title: string;
  description: string;
  isEnabled: boolean;
  onToggle: () => void;
};

const SettingRow = ({ title, description, isEnabled, onToggle }: SettingRowProps) => {
  return (
    <View style={styles.settingRow}>
      <View style={styles.textContainer}>
        <Text style={styles.settingTitle}>{title}</Text>
        <Text style={styles.settingDescription}>{description}</Text>
      </View>
      <Switch
        trackColor={{ false: "#E9E9EA", true: "#6A0DAD" }}
        thumbColor={"#FFFFFF"}
        onValueChange={onToggle}
        value={isEnabled}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 20, 
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6', 
  },
  textContainer: {
    flex: 1,
    marginRight: 15,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
  },
  settingDescription: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 5,
    lineHeight: 18,
  },
});

export default SettingRow;