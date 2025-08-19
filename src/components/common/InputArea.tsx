import React, { useState } from 'react';
import { View, TextInput, StyleSheet, ViewStyle, TouchableOpacity } from 'react-native';
import { colors } from '../../theme/tokens';
import { SvgProps } from 'react-native-svg';

type Props = {
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
  icon?: React.ComponentType<SvgProps>;          // sol ikon
  secureTextEntry?: boolean;                      // başlangıçta gizli mi?
  style?: ViewStyle;
  // 🔽 yeni (opsiyonel) props
  showPasswordToggle?: boolean;                   // sağda göz göster
  EyeOn?: React.ComponentType<SvgProps>;
  EyeOff?: React.ComponentType<SvgProps>;
};

export default function Input({
  placeholder,
  value,
  onChangeText,
  icon: Icon,
  secureTextEntry = false,
  style,
  showPasswordToggle = false,
  EyeOn,
  EyeOff,
}: Props) {
  const [hidden, setHidden] = useState<boolean>(secureTextEntry);

  return (
    <View style={[styles.container, style]}>
      {Icon && <Icon width={20} height={20} style={styles.icon} />}

      <TextInput
        placeholder={placeholder}
        placeholderTextColor={colors.inputAreatext}
        value={value}
        onChangeText={onChangeText}
        secureTextEntry={showPasswordToggle ? hidden : secureTextEntry}
        style={styles.input}
        autoCapitalize="none"
      />

      {showPasswordToggle && (EyeOn || EyeOff) && (
        <TouchableOpacity onPress={() => setHidden(v => !v)} style={styles.rightBtn} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
          {hidden ? (EyeOff ? <EyeOff width={24} height={24} /> : null)
                  : (EyeOn  ? <EyeOn  width={24} height={24} /> : null)}
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',           // ✨ mevcut yapı korunuyor
    alignItems: 'center',
    backgroundColor: colors.grayBg,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: colors.inputbarborder,
  },
  icon: {
    marginRight: 8,
  },
  input: {
    flex: 1,                        // input alanı esnesin
    fontSize: 16,
    color: colors.black,
  },
  rightBtn: {
    marginLeft: 8,                  // input ile göz arası
  },
});
