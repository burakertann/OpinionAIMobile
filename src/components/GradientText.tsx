// src/components/GradientText.tsx
import React from 'react';
import { Text, StyleProp, TextStyle, ColorValue } from 'react-native';
import MaskedView from '@react-native-masked-view/masked-view';
import { LinearGradient } from 'expo-linear-gradient';

type Point = { x: number; y: number };

type Props = {
  text: string;
  colors: readonly [ColorValue, ColorValue, ...ColorValue[]]; // ✅ En az iki renk
  style?: StyleProp<TextStyle>;
  start?: Point;
  end?: Point;
  locations?: readonly [number,number,...number[]];
};

export default function GradientText({ text, colors, style, start, end, locations }: Props) {
  return (
    <MaskedView maskElement={<Text style={style} allowFontScaling={false}>
      {text}
      </Text>}>
      <LinearGradient
        colors={colors}
        start={start ?? { x: 0, y: 0 }}
        end={end ?? { x: 1, y: 0 }}
        locations={locations}
      >
        <Text style={[style, { opacity: 0 }]} allowFontScaling={false}>
          {text}
          </Text>
      </LinearGradient>
    </MaskedView>
  );
}
