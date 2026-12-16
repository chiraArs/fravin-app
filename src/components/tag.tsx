import { StyleSheet, Text, View } from 'react-native';

import { Colors, Fonts, Radius, Tints } from '@/constants/theme';

/** Small pale-green label on recipe cards, e.g. "Balanced" or "280 Kcal" (design 01). */
export function Tag({ label }: { label: string }) {
  return (
    <View style={styles.tag}>
      <Text style={styles.text}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tag: {
    height: 23,
    justifyContent: 'center',
    paddingHorizontal: 10,
    borderRadius: Radius.pill,
    backgroundColor: Tints.oliveTint,
  },
  text: { fontFamily: Fonts.medium, fontSize: 14, lineHeight: 18, color: Colors.olive },
});
