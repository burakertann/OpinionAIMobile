import React from 'react';
import { View, StyleSheet } from 'react-native';
import PurpleMic from '../../assets/svgs/purple_mic.svg';
import Chip from '../Chip';
import ListeningBar from '../common/ListeningBar';
import Uyari from '../../assets/svgs/uyarı.svg';
import { colors } from '../../theme/tokens';

interface ListeningViewProps {
  onCancel: () => void;
  onFinish: () => void;
}

export default function ListeningView({ onCancel, onFinish }: ListeningViewProps) {
  return (
    <View style={styles.container}>
      {/* Concentric circles with mic */}
      <View style={styles.outerCircle}>
        <View style={styles.middleCircle}>
          <View style={styles.innerCircle}>
            <PurpleMic width={120} height={90} />
          </View>
        </View>
      </View>

      {/* Action chips */}
      <View style={styles.chipsContainer}>
        <Chip
          label="Tavsiye Al"
          style={styles.chip}
          textStyle={styles.chipText}
        />
        <Chip
          label="Özetle"
          style={styles.chip}
          textStyle={styles.chipText}
        />
      </View>

      {/* Listening controls */}
      <ListeningBar onPlusPress={onCancel} />
      
      {/* Warning icon */}
      <Uyari style={styles.warningIcon} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255,255,255,0.96)',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 30,
  },
  outerCircle: {
    width: 300,
    height: 300,
    borderRadius: 150,
    borderWidth: 3,
    borderColor: colors.brand,
    alignItems: 'center',
    justifyContent: 'center',
    opacity: 1,
    marginBottom: 20,
  },
  middleCircle: {
    width: 200,
    height: 200,
    borderRadius: 100,
    borderWidth: 3,
    borderColor: colors.brand,
    alignItems: 'center',
    justifyContent: 'center',
    opacity: 0.6,
  },
  innerCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 3,
    borderColor: colors.brand,
    alignItems: 'center',
    justifyContent: 'center',
    opacity: 0.2,
  },
  chipsContainer: {
    marginBottom: 20,
    width: '100%',
    height: '20%',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 10,
  },
  chip: {
    backgroundColor: colors.brand,
  },
  chipText: {
    color: colors.white,
  },
  warningIcon: {
    marginTop: 13,
  },
});
