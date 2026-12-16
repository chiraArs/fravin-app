import { router, type Href } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useTabBarSpace } from '@/components/tab-bar';
import { Colors, Fonts, MinTouch, Radius, Spacing, Type } from '@/constants/theme';

type Props = {
  title: string;
  /** Which Figma screenshot(s) this screen will become. */
  design: string;
  links?: { label: string; href: Href }[];
  showBack?: boolean;
  inTabs?: boolean;
};

/**
 * TEMPORARY (Stage 1): stands in for a screen until it is built,
 * so navigation can be tested end to end. Removed in later stages.
 */
export function PlaceholderScreen({ title, design, links = [], showBack, inTabs }: Props) {
  const tabSpace = useTabBarSpace();
  return (
    <SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={[styles.content, inTabs && { paddingBottom: tabSpace }]}>
        {showBack && <LinkButton label="‹ Back" onPress={() => router.back()} />}
        <Text style={Type.title}>{title}</Text>
        <Text style={Type.body}>Placeholder for design {design}</Text>
        {links.map((l) => (
          <LinkButton key={l.label} label={l.label} onPress={() => router.push(l.href)} />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

function LinkButton({ label, onPress }: { label: string; onPress: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={({ pressed }) => [styles.link, pressed && { backgroundColor: Colors.border }]}>
      <Text style={styles.linkText}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  content: { padding: Spacing.xl, gap: Spacing.md },
  link: {
    minHeight: MinTouch,
    justifyContent: 'center',
    paddingHorizontal: Spacing.lg,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.brandPrimary,
    backgroundColor: Colors.surface,
  },
  linkText: { fontFamily: Fonts.semiBold, fontSize: 16, color: Colors.brandPrimary },
});
