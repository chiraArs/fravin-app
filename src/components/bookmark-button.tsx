import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, StyleSheet } from 'react-native';

import { Colors, MinTouch, Tints } from '@/constants/theme';

type Props = {
  /** Name of the dish, for screen readers. */
  recipeName: string;
  onPress: () => void;
};

/** Pink round button with a filled red bookmark: removes a dish from the cookbook (design 06). */
export function BookmarkButton({ recipeName, onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`Remove ${recipeName} from cookbook`}
      style={({ pressed }) => [styles.button, pressed && styles.pressed]}>
      <Ionicons name="bookmark" size={20} color={Colors.brandPrimary} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: MinTouch,
    height: MinTouch,
    borderRadius: MinTouch / 2,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.brandPrimary,
    backgroundColor: Tints.brandTint,
  },
  pressed: { backgroundColor: Tints.dotTint },
});
