import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { Fragment } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { Avatar } from '@/components/avatar';
import { Button } from '@/components/button';
import { ScreenHeader } from '@/components/screen-header';
import { SettingsDivider, SettingsRow } from '@/components/settings-row';
import { StatusBarMock } from '@/components/status-bar-mock';
import { Colors, Fonts, Radius, Status, Tints } from '@/constants/theme';
import { CURRENT_USER_ID, getUser } from '@/data/users';

const BUTTON_HEIGHT = 54;

/**
 * Edit profile, Passwords and Security, Accessibility and Log-out have no design yet,
 * so (as agreed) they show a pressed state but do nothing.
 */
const notDesignedYet = () => {};

const ROWS = [
  { icon: 'restaurant-outline', label: 'Dietary goals & Allergies', onPress: () => router.push('/settings/dietary-goals') },
  { icon: 'notifications-outline', label: 'Notifications', onPress: () => router.push('/settings/notifications') },
  { icon: 'eye-outline', label: 'Passwords and Security', onPress: notDesignedYet },
  { icon: 'person-outline', label: 'Accessibility', onPress: notDesignedYet },
] as const;

export default function SettingsScreen() {
  const insets = useSafeAreaInsets();
  const me = getUser(CURRENT_USER_ID);
  const buttonBottom = Math.max(insets.bottom, 20);

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
      <StatusBarMock />
      <ScrollView
        contentContainerStyle={{ paddingBottom: BUTTON_HEIGHT + buttonBottom + 24 }}
        showsVerticalScrollIndicator={false}>
        <ScreenHeader title="Settings" />

        {/* Edit profile */}
        <Pressable
          onPress={notDesignedYet}
          accessibilityRole="button"
          accessibilityLabel={`Edit profile, ${me.name}`}
          style={({ pressed }) => [styles.profile, pressed && styles.pressed]}>
          <Avatar user={me} size={38} />
          <View style={styles.profileText}>
            <Text style={styles.profileTitle}>Edit profile</Text>
            <Text style={styles.profileName} numberOfLines={1}>
              {me.name}
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color={Tints.divider} />
        </Pressable>

        {/* Settings list */}
        <View style={styles.list}>
          {ROWS.map((row) => (
            <Fragment key={row.label}>
              <SettingsRow icon={row.icon} label={row.label} onPress={row.onPress} />
              <SettingsDivider />
            </Fragment>
          ))}
        </View>
      </ScrollView>

      <Button
        label="Log-out"
        variant="secondary"
        onPress={notDesignedYet}
        icon={<Ionicons name="log-out-outline" size={26} color={Status.warning} />}
        style={[styles.logout, { bottom: buttonBottom }]}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },

  profile: {
    height: 61,
    marginTop: 27.5,
    marginLeft: 17,
    marginRight: 15,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 12,
    paddingRight: 13,
    gap: 11,
    borderRadius: Radius.md,
    backgroundColor: Colors.surface,
    shadowColor: Colors.textPrimary,
    shadowOpacity: 0.25,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 3 },
    elevation: 4,
  },
  pressed: { backgroundColor: Colors.backgroundTint },
  profileText: { flex: 1 },
  profileTitle: { fontFamily: Fonts.bold, fontSize: 17, lineHeight: 22, color: Colors.textPrimary },
  profileName: { fontFamily: Fonts.regular, fontSize: 15, lineHeight: 20, color: Tints.textMuted },

  list: { marginTop: 46.5, marginLeft: 17, marginRight: 15 },

  logout: { position: 'absolute', left: 14.5, right: 18.5 },
});
