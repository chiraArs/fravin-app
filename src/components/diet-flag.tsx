import Ionicons from '@expo/vector-icons/Ionicons';
import { StyleSheet, Text, View } from 'react-native';

import { Colors, Fonts, Radius, Status } from '@/constants/theme';
import type { DietFlag } from '@/utils/diet-check';

/**
 * Pill that says whether a dish fits the user's dietary goals (design 03):
 * green shield = fits, orange warning triangle = conflicts.
 */
export function DietFlagPill({ flag }: { flag: DietFlag }) {
  const ok = flag.kind === 'ok';
  return (
    <View
      style={[styles.pill, { backgroundColor: ok ? Status.okFill : Status.warningFill }]}
      accessible
      accessibilityLabel={ok ? `Fits your goals: ${flag.label}` : `Warning: ${flag.label}`}>
      <Ionicons
        name={ok ? 'shield-checkmark-outline' : 'warning-outline'}
        size={22}
        color={ok ? Colors.olive : Status.warning}
      />
      <Text style={styles.label}>{flag.label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  pill: {
    height: 32,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingLeft: 7,
    paddingRight: 12,
    borderRadius: Radius.pill,
  },
  label: { fontFamily: Fonts.regular, fontSize: 15, lineHeight: 20, letterSpacing: -0.2, color: Colors.textPrimary },
});
