import Ionicons from '@expo/vector-icons/Ionicons';
import type { ComponentProps } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Colors, Radius, Tints, Type } from '@/constants/theme';

type IconName = ComponentProps<typeof Ionicons>['name'];

const ICON_CIRCLE = 36;

type Props = {
  icon: IconName;
  label: string;
  onPress: () => void;
};

/** White rounded row: beige icon circle, label and grey chevron (design 12). */
export function SettingsRow({ icon, label, onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}>
      <View style={styles.iconCircle}>
        <Ionicons name={icon} size={22} color={Tints.textMuted} />
      </View>
      <Text style={styles.label} numberOfLines={1}>
        {label}
      </Text>
      <Ionicons name="chevron-forward" size={18} color={Tints.divider} />
    </Pressable>
  );
}

/** Thin grey line between settings rows (design 12). */
export function SettingsDivider() {
  return <View style={styles.divider} />;
}

const styles = StyleSheet.create({
  row: {
    height: 60,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingLeft: 12,
    paddingRight: 13,
    borderRadius: Radius.md,
    backgroundColor: Colors.surface,
  },
  pressed: { backgroundColor: Colors.backgroundTint },
  iconCircle: {
    width: ICON_CIRCLE,
    height: ICON_CIRCLE,
    borderRadius: ICON_CIRCLE / 2,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.border,
  },
  label: { ...Type.body, fontSize: 16.5, flex: 1 },
  divider: { height: 1, marginHorizontal: 14, marginVertical: 5, backgroundColor: Tints.divider },
});
