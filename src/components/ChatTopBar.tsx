// src/components/chat/ChatTopBar.tsx
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ViewStyle, TextStyle } from 'react-native';
import { SvgProps } from 'react-native-svg';
import { colors } from '../theme/tokens';

type Props = {
  title: string;
  LeftIcon?: React.ComponentType<SvgProps>;
  RightIcon?: React.ComponentType<SvgProps>;
  onLeftPress?: () => void;
  onRightPress?: () => void;
  containerStyle?: ViewStyle; // ekran bazlı override
  titleStyle?: TextStyle;     // font/size override
};

export default function ChatTopBar({
  title,
  LeftIcon,
  RightIcon,
  onLeftPress,
  onRightPress,
  containerStyle,
  titleStyle,
}: Props) {
  return (
    <View style={[styles.container, containerStyle]}>
      {/* Sol alan: sabit genişlik -> ortadaki başlık her zaman merkezde kalır */}
      <View style={styles.side}>
        {LeftIcon ? (
          <TouchableOpacity onPress={onLeftPress} 
          activeOpacity={0.6} 
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
            <LeftIcon width={24} height={24} />
          </TouchableOpacity>
        ) : null}
      </View>

      {/* Orta başlık */}
      <View style={styles.center}>
        <Text numberOfLines={1} style={[styles.title, titleStyle]}>{title}</Text>
      </View>

      {/* Sağ alan: sabit genişlik */}
      <View style={[styles.side, { alignItems: 'flex-end' }]}>
        {RightIcon ? (
          <TouchableOpacity onPress={onRightPress} activeOpacity={0.6} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
            <RightIcon width={24} height={24} />
          </TouchableOpacity>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 52,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    backgroundColor: 'transparent', // arkadaki gradient/SVG görünsün
  },
  side: { width: 44, alignItems: 'flex-start', justifyContent: 'center' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  title: {
    color: colors.brand,
    fontSize: 22,
    fontWeight: '700',
  },
});
