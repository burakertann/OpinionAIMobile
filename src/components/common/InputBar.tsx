// src/components/common/InputBar.tsx
import React from 'react';
import {
  View,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { colors } from '../../theme/tokens';
import {
  scaleWidth as sw,
  scaleHeight as sh,
  scaleFont as sf,
} from '@raahimkhan23/react-native-responsive-utils';
// SVG yollarını kendi dosya adına göre gerekirse değiştir
import PlusIcon from '../../assets/svgs/plus_icon.svg';
import MicIcon from '../../assets/svgs/mic_icon.svg';
import SendIcon from '../../assets/svgs/send_icon.svg';

type Props = {
  value: string;
  onChangeText: (t: string) => void;
  placeholder?: string;
  onSend?: () => void;
  onMicPress?: () => void;
  onPlusPress?: () => void;
  disabled?: boolean;
  onFocus?: () => void,
  // ekran bazlı özelleştirme
  containerStyle?: ViewStyle;
  inputStyle?: TextStyle;
};

export default function InputBar({
  value,
  onChangeText,
  placeholder = 'Mesajınızı veya vakayı...',
  onSend,
  onMicPress,
  onPlusPress,
  disabled,
  containerStyle,
  inputStyle,
}: Props) {
  const noop = () => {};
  const canSend = !disabled && value.trim().length > 0;


  return (
    <View style={[styles.wrap, containerStyle]}>
      <View style={styles.bar}>
        <TouchableOpacity
          onPress={onPlusPress ?? noop}
          activeOpacity={0.6}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          style={styles.iconPad}
        >
          <PlusIcon width={22} height={22} />
        </TouchableOpacity>

        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor="rgba(0,0,0,0.35)"
          style={[styles.input, inputStyle]}
          returnKeyType="send"
          onSubmitEditing={() => canSend && (onSend ?? noop)()}
        />

        <TouchableOpacity
          onPress={onMicPress ?? noop}
          activeOpacity={0.6}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          style={styles.iconPad}
        >
          <MicIcon width={22} height={22} />
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => {
            if (canSend) (onSend ?? noop)();
          }}
          activeOpacity={0.7}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          style={[styles.sendBtn, !canSend && { opacity: 0.5 }]}
          disabled={!canSend}
        >
          <SendIcon width={sw(33)} height={sw(33)} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    paddingHorizontal: sw(16),
    paddingBottom: sh(12),
  },
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: sw(45),        // büyük pill görünüm
    paddingLeft: sw(8),
    paddingRight: sw(8),
    minHeight: sh(54),
    // hafif dış gölge
    shadowColor: 'rgba(0,0,0,0.15)',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 3,
  },
  iconPad: { paddingHorizontal: sw(8)},
  input: {
    flex: 1,
    fontSize: sf(16),
    marginHorizontal: sw(4),
    paddingVertical : 0,
  },
  sendBtn: {
    width: sw(44),
    height: sw(44),
    borderRadius: 22,
    backgroundColor: colors.brand,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: sw(6),
  },
});
