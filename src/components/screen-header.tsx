import { StyleSheet, Text, View } from 'react-native';

import { BackButton } from '@/components/back-button';
import { Type } from '@/constants/theme';

type Props = {
  title: string;
  /** Where the back button goes. Defaults to the previous screen. */
  onBack?: () => void;
};

/** Round back button with a big bold title beside it (designs 12, 13, 16). */
export function ScreenHeader({ title, onBack }: Props) {
  return (
    <View style={styles.row}>
      <BackButton onPress={onBack} />
      <Text style={styles.title} accessibilityRole="header" numberOfLines={1}>
        {title}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingTop: 11.5, paddingLeft: 15.5, paddingRight: 16 },
  title: { ...Type.title, letterSpacing: -0.8, flexShrink: 1 },
});
