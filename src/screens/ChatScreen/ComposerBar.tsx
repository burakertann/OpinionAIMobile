import React, { useRef } from 'react';
import { View, ViewProps, ViewStyle, LayoutChangeEvent } from 'react-native';
import InputBar from '../../components/common/InputBar';

type ComposerBarProps = {
  value: string;
  onChangeText: (v: string) => void;
  onSend: () => void;
  disabled?: boolean;
  containerStyle?: ViewStyle;
  onHeightChange?: (h: number) => void;
  onMicPress : () => void;
} & Omit<ViewProps, 'onLayout'>;

export default function ComposerBar({
  value,
  onChangeText,
  onSend,
  disabled,
  containerStyle,
  onHeightChange,
  onMicPress,
  ...rest
}: ComposerBarProps) {
  const lastH = useRef<number>(0);

  const handleLayout = (e: LayoutChangeEvent) => {
    const h = Math.round(e.nativeEvent.layout.height);
    if (h !== lastH.current) {
      lastH.current = h;
      onHeightChange?.(h);
    }
  };

  return (
    <View onLayout={handleLayout} style={containerStyle} {...rest}>
      <InputBar
        value={value}
        onChangeText={onChangeText}
        onSend={onSend}
        disabled={!!disabled}
        onMicPress={onMicPress}
      />
    </View>
  );
}

