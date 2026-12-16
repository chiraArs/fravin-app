import Ionicons from '@expo/vector-icons/Ionicons';
import type { BottomTabBarProps } from 'expo-router/js-tabs';
import type { ComponentProps } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Colors, Fonts, MinTouch, Radius, Spacing, Tints } from '@/constants/theme';

type IconName = ComponentProps<typeof Ionicons>['name'];

const TABS: Record<string, { label: string; icon: IconName }> = {
  '(home)': { label: 'Home', icon: 'home-outline' },
  cookbook: { label: 'Cookbook', icon: 'bookmark-outline' },
  notifications: { label: 'Notifications', icon: 'notifications-outline' },
  profile: { label: 'Profile', icon: 'person-outline' },
};

const BAR_HEIGHT = 68;
const BAR_BOTTOM_GAP = Spacing.sm;

/** Space screens must leave at the bottom so the floating bar does not cover content. */
export function useTabBarSpace() {
  const insets = useSafeAreaInsets();
  return BAR_HEIGHT + BAR_BOTTOM_GAP + insets.bottom + Spacing.lg;
}

/** Floating white tab bar (designs 01, 02, 06, 11, 15). */
export function TabBar({ state, emitter, navigateToTab }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[styles.bar, { bottom: BAR_BOTTOM_GAP + insets.bottom }]}
      accessibilityRole="tablist">
      {state.routes.map((route, index) => {
        const tab = TABS[route.name];
        if (!tab) return null;
        const focused = state.index === index;
        const color = focused ? Colors.brandPrimary : Tints.textMuted;

        const onPress = () => {
          const event = emitter.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
          if (!focused && !event.defaultPrevented) navigateToTab(route.key);
        };

        return (
          <Pressable
            key={route.key}
            onPress={onPress}
            accessibilityRole="tab"
            accessibilityState={{ selected: focused }}
            accessibilityLabel={tab.label}
            style={({ pressed }) => [styles.item, pressed && styles.pressed]}>
            <View style={[styles.iconPill, focused && styles.iconPillActive]}>
              <Ionicons name={tab.icon} size={24} color={color} />
            </View>
            <Text style={[styles.label, { color }]} numberOfLines={1}>
              {tab.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    position: 'absolute',
    left: Spacing.lg,
    right: Spacing.lg,
    height: BAR_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: Radius.xl,
    paddingHorizontal: Spacing.sm,
    shadowColor: Colors.textPrimary,
    shadowOpacity: 0.08,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
  item: {
    flex: 1,
    minHeight: MinTouch,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
  },
  pressed: { opacity: 0.6 },
  iconPill: {
    width: 54,
    height: 30,
    borderRadius: Radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconPillActive: { backgroundColor: Tints.brandTint },
  label: { fontFamily: Fonts.medium, fontSize: 12, lineHeight: 16 },
});
