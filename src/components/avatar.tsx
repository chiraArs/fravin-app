import { Image } from 'expo-image';
import { StyleSheet, Text, View } from 'react-native';

import { Colors, Fonts } from '@/constants/theme';
import type { User } from '@/data/types';

type Props = {
  user: User;
  size: number;
};

/**
 * Round avatar: the person's portrait from the designs if there is one,
 * otherwise their first initial on their palette colour.
 */
export function Avatar({ user, size }: Props) {
  const shape = { width: size, height: size, borderRadius: size / 2 };
  // Big avatars use the sharper portrait when there is one.
  const portrait = size > 60 ? (user.avatarLarge ?? user.avatar) : user.avatar;

  if (portrait) {
    return (
      <Image
        source={portrait}
        style={shape}
        contentFit="cover"
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
      />
    );
  }

  const background = Colors[user.avatarColor];
  // White text fails contrast on saffron, so saffron avatars use dark text.
  const color = user.avatarColor === 'saffron' ? Colors.textPrimary : Colors.surface;

  return (
    <View
      style={[styles.circle, shape, { backgroundColor: background }]}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants">
      <Text style={[styles.initial, { color, fontSize: size * 0.45 }]}>{user.name.charAt(0)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  circle: { alignItems: 'center', justifyContent: 'center' },
  initial: { fontFamily: Fonts.semiBold, includeFontPadding: false },
});
