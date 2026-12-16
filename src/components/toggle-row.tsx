import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Colors, Radius, Tints, Type } from '@/constants/theme';

const TRACK_WIDTH = 52;
const TRACK_HEIGHT = 31;
const KNOB = 25;
const KNOB_INSET = (TRACK_HEIGHT - KNOB) / 2;

/** On/off switch: olive when on, beige when off, white knob (design 16). Display only; the row handles taps. */
export function ToggleSwitch({ value }: { value: boolean }) {
  return (
    <View style={[styles.track, { backgroundColor: value ? Colors.olive : Colors.border }]}>
      <View style={[styles.knob, value ? styles.knobOn : styles.knobOff]} />
    </View>
  );
}

type Props = {
  label: string;
  value: boolean;
  onChange: (value: boolean) => void;
};

/** White row with a label and a switch; tapping anywhere on the row flips it (design 16). */
export function ToggleRow({ label, value, onChange }: Props) {
  return (
    <Pressable
      onPress={() => onChange(!value)}
      accessibilityRole="switch"
      accessibilityLabel={label}
      accessibilityState={{ checked: value }}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}>
      <Text style={styles.label} numberOfLines={1}>
        {label}
      </Text>
      <ToggleSwitch value={value} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    height: 42,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 12.5,
    paddingRight: 14,
    borderRadius: Radius.md,
    borderBottomWidth: 1,
    borderBottomColor: Tints.divider,
    backgroundColor: Colors.surface,
  },
  pressed: { backgroundColor: Colors.backgroundTint },
  label: { ...Type.body, fontSize: 17, flex: 1 },
  track: { width: TRACK_WIDTH, height: TRACK_HEIGHT, borderRadius: TRACK_HEIGHT / 2, justifyContent: 'center' },
  knob: {
    position: 'absolute',
    width: KNOB,
    height: KNOB,
    borderRadius: KNOB / 2,
    backgroundColor: Colors.surface,
    shadowColor: Colors.textPrimary,
    shadowOpacity: 0.2,
    shadowRadius: 2,
    shadowOffset: { width: 0, height: 1 },
    elevation: 2,
  },
  knobOn: { right: KNOB_INSET },
  knobOff: { left: KNOB_INSET },
});
