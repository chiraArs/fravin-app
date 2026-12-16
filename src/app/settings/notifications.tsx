import { router, useNavigation } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ScreenHeader } from '@/components/screen-header';
import { StatusBarMock } from '@/components/status-bar-mock';
import { ToggleRow } from '@/components/toggle-row';
import { Colors, Fonts } from '@/constants/theme';
import type { NotificationPrefs } from '@/data/types';
import { useAppState } from '@/state/app-state';

const SECTIONS: { title: string; rows: { key: keyof NotificationPrefs; label: string }[] }[] = [
  {
    title: 'General',
    rows: [
      { key: 'push', label: 'Push notifications' },
      { key: 'updates', label: 'Updates & new features' },
    ],
  },
  {
    title: 'Activity',
    rows: [
      { key: 'reviewReplies', label: 'Review replies' },
      { key: 'newDishes', label: 'New dishes' },
      { key: 'communityNews', label: 'Community news' },
    ],
  },
];

/** Notification settings (design 16). Each switch saves straight away. */
export default function NotificationSettingsScreen() {
  const { notificationPrefs, setNotificationPref } = useAppState();
  const navigation = useNavigation();

  /**
   * Back always lands on Settings, and Settings' own back then lands on Profile:
   * - came Profile → Settings → here: Settings is underneath, so just go back;
   * - came from the Notifications tab: switch to the Profile tab and open Settings on top of it.
   */
  const backToSettings = () => {
    const { routes, index } = navigation.getState() ?? { routes: [], index: 0 };
    const previous = routes[index - 1];
    if (previous?.name === 'settings/index') {
      router.back();
    } else {
      router.dismissTo('/profile');
      router.push('/settings');
    }
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'left', 'right', 'bottom']}>
      <StatusBarMock />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <ScreenHeader title="Notifications" onBack={backToSettings} />

        {SECTIONS.map((section, i) => (
          <View key={section.title}>
            <Text style={[styles.heading, i === 0 ? styles.firstHeading : styles.nextHeading]} accessibilityRole="header">
              {section.title}
            </Text>
            <View style={styles.rows}>
              {section.rows.map((row) => (
                <ToggleRow
                  key={row.key}
                  label={row.label}
                  value={notificationPrefs[row.key]}
                  onChange={(value) => setNotificationPref(row.key, value)}
                />
              ))}
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  content: { paddingBottom: 32 },
  heading: { fontFamily: Fonts.bold, fontSize: 25, lineHeight: 30, letterSpacing: -0.5, marginLeft: 26, color: Colors.textPrimary },
  firstHeading: { marginTop: 65.5 },
  nextHeading: { marginTop: 100 },
  rows: { gap: 14, marginTop: 28, marginLeft: 25, marginRight: 7 },
});
