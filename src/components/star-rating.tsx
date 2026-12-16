import Ionicons from '@expo/vector-icons/Ionicons';
import { StyleSheet, View } from 'react-native';

import { Colors } from '@/constants/theme';

type Props = {
  /** 0–5; rounded to the nearest whole star. */
  rating: number;
  size?: number;
  gap?: number;
};

/** Row of five saffron stars; unfilled stars are pale beige (designs 03, 07). */
export function StarRating({ rating, size = 20, gap = 3 }: Props) {
  const filled = Math.round(rating);
  return (
    <View
      style={[styles.row, { gap }]}
      accessible
      accessibilityRole="image"
      accessibilityLabel={`${filled} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Ionicons key={n} name="star" size={size} color={n <= filled ? Colors.saffron : Colors.border} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center' },
});
