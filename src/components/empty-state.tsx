import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Colors, Tints, Type } from '@/constants/theme';

const CIRCLE_SIZE = 150;

type Props = {
  /** Drawing shown inside the tan circle. */
  icon: ReactNode;
  title: string;
  message: string;
};

/** Tan circle with an icon, a bold title and a muted line under it (design 02). */
export function EmptyState({ icon, title, message }: Props) {
  return (
    <View style={styles.wrap} accessible accessibilityLabel={`${title}. ${message}`}>
      <View style={styles.circle}>{icon}</View>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.message}>{message}</Text>
    </View>
  );
}

/** Thin-lined magnifying glass used in the "No dishes found" circle. */
export function MagnifierIcon() {
  return (
    <View style={styles.magnifier}>
      <View style={styles.lens} />
      <View style={styles.handle} />
    </View>
  );
}

const STROKE = 1.5;

const styles = StyleSheet.create({
  wrap: { alignItems: 'center' },
  circle: {
    width: CIRCLE_SIZE,
    height: CIRCLE_SIZE,
    borderRadius: CIRCLE_SIZE / 2,
    backgroundColor: Colors.backgroundTint,
  },
  title: { ...Type.subheading, fontSize: 19, marginTop: 20, textAlign: 'center' },
  message: { ...Type.body, color: Tints.textMuted, textAlign: 'center' },

  // Positions measured from the Figma export (inside the 150 pt circle).
  magnifier: { ...StyleSheet.absoluteFill },
  lens: {
    position: 'absolute',
    left: 38,
    top: 37,
    width: 68,
    height: 68,
    borderRadius: 34,
    borderWidth: STROKE,
    borderColor: Colors.textPrimary,
  },
  handle: {
    position: 'absolute',
    left: 91.5,
    top: 103.25,
    width: 26,
    height: STROKE,
    borderRadius: STROKE / 2,
    backgroundColor: Colors.textPrimary,
    transform: [{ rotate: '45deg' }],
  },
});
