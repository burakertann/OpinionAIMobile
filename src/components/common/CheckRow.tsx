// CheckRow.tsx
import React from 'react';
import { Pressable, View, Text, StyleSheet } from 'react-native';

type Props = {
  checked?: boolean;
  onToggle?: () => void;
  prefix?: string;
  linkText: string;
  suffix?: string;
  onPressLink?: () => void;
  showBox?: boolean;                  // 👈 ekledik
};

export default function CheckRow({
  checked = false,
  onToggle,
  prefix = '',
  linkText,
  suffix = '',
  onPressLink,
  showBox = true,
}: Props) {
  const pressHandler = showBox ? onToggle : undefined;

  return (
    <Pressable
      onPress={pressHandler}
      style={[styles.row, !showBox && { gap: 0 }]}   // 👈 kutu yoksa gap yok
      hitSlop={6}
      accessibilityRole={showBox ? 'checkbox' : undefined}
      accessibilityState={showBox ? { checked } : undefined}
    >
      {showBox && (                                      // 👈 koşullu render
        <View style={[styles.box, checked && styles.boxChecked]} />
      )}

      <Text style={styles.text}>
        {prefix}
        <Text
          style={styles.link}
          onPress={(e) => { e.stopPropagation(); onPressLink?.(); }}
        >
          {linkText}
        </Text>
        {suffix}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 6 },
  box: { width: 22, height: 22, borderRadius: 6, borderWidth: 1, borderColor: '#D1D5DB', backgroundColor: '#FFF' },
  boxChecked: { borderColor: '#6D28D9', backgroundColor: '#6D28D9' },
  text: { fontSize: 16, color: '#6B7280' },
  link: { color: '#6D28D9', textDecorationLine: 'underline' },
});
