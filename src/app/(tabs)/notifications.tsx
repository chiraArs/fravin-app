import { Image } from 'expo-image';
import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { StatusBarMock } from '@/components/status-bar-mock';
import { useTabBarSpace } from '@/components/tab-bar';
import { Colors, Fonts, Tints, Type } from '@/constants/theme';

const ILLUSTRATION = 200;

/**
 * Notifications tab. The app has no notifications yet, so this is always
 * the empty state (design 15).
 */
export default function NotificationsScreen() {
  const tabSpace = useTabBarSpace();

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
      <StatusBarMock />
      <ScrollView contentContainerStyle={{ paddingBottom: tabSpace }} showsVerticalScrollIndicator={false}>
        <Text style={styles.title} accessibilityRole="header">
          Notifications
        </Text>

        {/* Circle and heading sit slightly left of centre, as in the design. */}
        <View style={styles.illustrationBlock}>
          <Image
            source={require('@/assets/images/illustrations/no-notifications.png')}
            style={styles.illustration}
            contentFit="cover"
            accessibilityElementsHidden
            importantForAccessibility="no-hide-descendants"
          />
          <Text style={styles.emptyTitle}>No notifications yet</Text>
        </View>
        <Text style={styles.emptyText}>{"You'll see review replies and new dishes that fit your goals here"}</Text>

        <Pressable
          onPress={() => router.push('/settings/notifications')}
          accessibilityRole="link"
          accessibilityLabel="Manage notifications"
          hitSlop={12}
          style={({ pressed }) => [styles.manage, pressed && styles.managePressed]}>
          <Text style={styles.manageText}>Manage notifications {'>'}</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  title: { ...Type.title, letterSpacing: -0.8, marginTop: 13, marginLeft: 17.5 },

  illustrationBlock: { alignItems: 'center', marginTop: 93, paddingRight: 24 },
  illustration: { width: ILLUSTRATION, height: ILLUSTRATION, borderRadius: ILLUSTRATION / 2 },
  emptyTitle: { ...Type.subheading, fontSize: 19, marginTop: 19.5, textAlign: 'center' },
  emptyText: { ...Type.body, color: Tints.textMuted, marginTop: 19, paddingHorizontal: 16, textAlign: 'center' },

  manage: { alignSelf: 'center', marginTop: 56, marginLeft: 13.5 },
  managePressed: { opacity: 0.6 },
  manageText: { fontFamily: Fonts.regular, fontSize: 17, lineHeight: 24, color: Colors.brandPrimary },
});
