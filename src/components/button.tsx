import type { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, type StyleProp, type ViewStyle } from 'react-native';

import { Colors, Radius, Tints, Type } from '@/constants/theme';

type Props = {
  label: string;
  onPress: () => void;
  /** primary = filled red (e.g. "Add to cookbook"); secondary = white with red outline (e.g. "Keep browsing"). */
  variant?: 'primary' | 'secondary';
  disabled?: boolean;
  /** Optional icon before the label (e.g. Log-out, design 12). */
  icon?: ReactNode;
  style?: StyleProp<ViewStyle>;
};

/** Full-width 54 pt button (designs 03, 05, 07, 12). */
export function Button({ label, onPress, variant = 'primary', disabled, icon, style }: Props) {
  const primary = variant === 'primary';
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled: !!disabled }}
      style={({ pressed }) => [
        styles.base,
        primary ? styles.primary : styles.secondary,
        pressed && (primary ? styles.primaryPressed : styles.secondaryPressed),
        disabled && styles.disabled,
        style,
      ]}>
      {icon}
      <Text style={[Type.button, { color: primary ? Colors.surface : Colors.brandPrimary }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    height: 54,
    borderRadius: Radius.xl,
    flexDirection: 'row',
    gap: 12,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  primary: {
    backgroundColor: Colors.brandPrimary,
    shadowColor: Colors.textPrimary,
    shadowOpacity: 0.12,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  primaryPressed: { opacity: 0.85 },
  secondary: {
    backgroundColor: Colors.surface,
    borderWidth: 1.5,
    borderColor: Colors.brandPrimary,
  },
  secondaryPressed: { backgroundColor: Tints.brandTint },
  disabled: { opacity: 0.5 },
});
