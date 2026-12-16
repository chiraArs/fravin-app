import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, StyleSheet, View } from 'react-native';

import { Colors, MinTouch } from '@/constants/theme';

const STAR = 40;

type Props = {
  value: number;
  onChange: (rating: number) => void;
  /** Red outlines when the user tried to submit without a rating (design 09). */
  invalid?: boolean;
};

/** Five big tappable stars for rating a dish (designs 08, 09). */
export function StarPicker({ value, onChange, invalid }: Props) {
  return (
    <View style={styles.row} accessibilityRole="radiogroup" accessibilityLabel="Rating">
      {[1, 2, 3, 4, 5].map((n) => {
        const filled = n <= value;
        return (
          <Pressable
            key={n}
            onPress={() => onChange(n)}
            accessibilityRole="radio"
            accessibilityState={{ checked: n === value }}
            accessibilityLabel={`${n} star${n === 1 ? '' : 's'}`}
            style={({ pressed }) => [styles.star, pressed && styles.pressed]}>
            <Ionicons name="star" size={STAR} color={filled ? Colors.saffron : Colors.border} />
            {invalid && !filled && (
              <Ionicons name="star-outline" size={STAR} color={Colors.brandPrimary} style={styles.outline} />
            )}
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'center', gap: 10 },
  star: { width: MinTouch, height: MinTouch, alignItems: 'center', justifyContent: 'center' },
  pressed: { transform: [{ scale: 0.9 }], opacity: 0.8 },
  outline: { position: 'absolute' },
});
