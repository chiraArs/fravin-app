import { Platform, StyleSheet, Text, View } from 'react-native';

import { Colors, Fonts } from '@/constants/theme';

/** Height of the iPhone status bar in the Figma frames. */
export const STATUS_BAR_HEIGHT = 47;

const SIGNAL_BARS = [4, 6, 8.5, 11];

/**
 * Figma-style status bar (9:41, signal, battery).
 * Only drawn on web: on a phone the real system status bar is already there,
 * and a second one would overlap it.
 */
export function StatusBarMock() {
  if (Platform.OS !== 'web') return null;

  return (
    <View style={styles.bar} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      <Text style={styles.time}>9:41</Text>
      <View style={styles.right}>
        <View style={styles.signal}>
          {SIGNAL_BARS.map((h) => (
            <View key={h} style={[styles.signalBar, { height: h }]} />
          ))}
        </View>
        <View style={styles.battery}>
          <View style={styles.batteryBody}>
            <View style={styles.batteryFill} />
          </View>
          <View style={styles.batteryCap} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    height: STATUS_BAR_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 13,
    paddingLeft: 28,
    paddingRight: 28,
  },
  time: { fontFamily: Fonts.semiBold, fontSize: 16, lineHeight: 22, color: Colors.textPrimary },
  right: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  signal: { flexDirection: 'row', alignItems: 'flex-end', gap: 1.5, height: 11 },
  signalBar: { width: 3, borderRadius: 1, backgroundColor: Colors.textPrimary },
  battery: { flexDirection: 'row', alignItems: 'center', gap: 1 },
  batteryBody: {
    width: 24,
    height: 12,
    borderRadius: 4,
    borderWidth: 1.2,
    borderColor: Colors.textPrimary,
    padding: 1.5,
  },
  batteryFill: { flex: 1, borderRadius: 2, backgroundColor: Colors.textPrimary },
  batteryCap: { width: 1.5, height: 4, borderRadius: 1, backgroundColor: Colors.textPrimary },
});
