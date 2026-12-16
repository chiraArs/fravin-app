import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Colors, Tints } from '@/constants/theme';

const DOT = 12;
const STEP_MS = 300;

/** Three dots; one at a time turns red and lifts up (design 04). */
export function LoadingDots() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setActive((i) => (i + 1) % 3), STEP_MS);
    return () => clearInterval(timer);
  }, []);

  return (
    <View style={styles.row} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      {[0, 1, 2].map((i) => (
        <View key={i} style={[styles.dot, i === active && styles.dotActive]} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'flex-end', gap: 10, height: DOT + 8 },
  dot: { width: DOT, height: DOT, borderRadius: DOT / 2, backgroundColor: Tints.dotTint },
  dotActive: { backgroundColor: Colors.brandPrimary, transform: [{ translateY: -8 }] },
});
