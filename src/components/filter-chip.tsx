import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, StyleSheet, Text, type StyleProp, type ViewStyle } from 'react-native';

import { Colors, Fonts, MinTouch, Radius, Tints } from '@/constants/theme';

const CHIP_HEIGHT = 39;

type Props = {
  label: string;
  selected: boolean;
  onPress: () => void;
  /** Extra layout, e.g. a fixed width for the Dietary goals grid (design 13). */
  style?: StyleProp<ViewStyle>;
  /** Tighter padding, smaller tick and text, so labels fit fixed-width grid chips (design 13). */
  compact?: boolean;
};

/** Pill-shaped filter / choice chip (designs 01, 06, 13). Selected = pink fill, red border and a tick. */
export function FilterChip({ label, selected, onPress, style, compact }: Props) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="checkbox"
      accessibilityState={{ checked: selected }}
      accessibilityLabel={label}
      // Chip is 39 pt tall; extend the touch area to the 44 pt minimum.
      hitSlop={{ top: (MinTouch - CHIP_HEIGHT) / 2, bottom: (MinTouch - CHIP_HEIGHT) / 2 }}
      style={({ pressed }) => [
        styles.chip,
        selected && styles.chipSelected,
        compact && styles.chipCompact,
        pressed && styles.pressed,
        style,
      ]}>
      {selected && <Ionicons name="checkmark" size={compact ? 16 : 18} color={Colors.brandPrimary} />}
      <Text style={[styles.label, selected && styles.labelSelected, compact && styles.labelCompact]} numberOfLines={1}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    height: CHIP_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingHorizontal: 16,
    borderRadius: Radius.pill,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.surface,
  },
  chipSelected: {
    paddingHorizontal: 18,
    borderColor: Colors.brandPrimary,
    backgroundColor: Tints.brandTint,
  },
  chipCompact: { paddingHorizontal: 3, gap: 4 },
  pressed: { opacity: 0.6 },
  label: { fontFamily: Fonts.regular, fontSize: 15, lineHeight: 20, color: Colors.textPrimary },
  // Regular weight even when selected (as in design 13), so "✓ Vegetarian" fits.
  labelCompact: { fontFamily: Fonts.regular, fontSize: 14.5, letterSpacing: -0.3 },
  labelSelected: { fontFamily: Fonts.medium, color: Colors.brandPrimary },
});
