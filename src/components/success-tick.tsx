import Ionicons from '@expo/vector-icons/Ionicons';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { Colors } from '@/constants/theme';

const SIZE = 64;

/** Green circle with a white tick, shown when something succeeded (designs 05, 10). */
export function SuccessTick({ style }: { style?: StyleProp<ViewStyle> }) {
  return (
    <View style={[styles.circle, style]} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      <Ionicons name="checkmark" size={32} color={Colors.surface} />
    </View>
  );
}

const styles = StyleSheet.create({
  circle: {
    width: SIZE,
    height: SIZE,
    borderRadius: SIZE / 2,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.olive,
  },
});
