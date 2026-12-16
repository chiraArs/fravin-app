import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Avatar } from '@/components/avatar';
import { ReviewCard } from '@/components/review-card';
import { StatusBarMock } from '@/components/status-bar-mock';
import { useTabBarSpace } from '@/components/tab-bar';
import { Colors, Fonts, MinTouch, Radius, Status, Tints, Type } from '@/constants/theme';
import { RECIPES } from '@/data/recipes';
import { CURRENT_USER_ID, getUser } from '@/data/users';
import { useAppState } from '@/state/app-state';

const GEAR_SIZE = 30;

export default function ProfileScreen() {
  const tabSpace = useTabBarSpace();
  const { myReviews, savedIds, goals } = useAppState();
  const me = getUser(CURRENT_USER_ID);

  const posts = RECIPES.filter((r) => r.authorId === CURRENT_USER_ID).length;
  const goalsText = goals.diets.length > 0 ? goals.diets.join(' · ') : 'None set';

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
      <StatusBarMock />
      <ScrollView contentContainerStyle={{ paddingBottom: tabSpace }} showsVerticalScrollIndicator={false}>
        {/* Title + settings */}
        <View style={styles.header}>
          <Text style={styles.title} accessibilityRole="header">
            My Profile
          </Text>
          <Pressable
            onPress={() => router.push('/settings')}
            accessibilityRole="button"
            accessibilityLabel="Settings"
            // 30 pt circle; extend touch area to 44 pt.
            hitSlop={(MinTouch - GEAR_SIZE) / 2}
            style={({ pressed }) => [styles.gear, pressed && styles.gearPressed]}>
            <Ionicons name="settings-outline" size={22} color={Tints.textMuted} />
          </Pressable>
        </View>

        {/* Who I am */}
        <View style={styles.identity}>
          <Avatar user={me} size={98} />
          <Text style={styles.name}>{me.name}</Text>
          {me.handle && <Text style={styles.handle}>{me.handle}</Text>}
        </View>

        {/* Counts */}
        <View style={styles.counts}>
          <Count value={posts} label="Posts" />
          <Count value={myReviews.length} label="Reviews" />
          <Count value={savedIds.length} label="Saves" />
        </View>

        {/* Dietary goals: opens Choose goals (design 13) */}
        <Pressable
          onPress={() => router.push('/settings/dietary-goals')}
          accessibilityRole="button"
          accessibilityLabel={`Your dietary goals: ${goalsText}`}
          accessibilityHint="Opens your dietary goals"
          style={({ pressed }) => [styles.goals, pressed && styles.goalsPressed]}>
          <View style={styles.goalsText}>
            <Text style={styles.goalsTitle}>Your dietary goals:</Text>
            <Text style={styles.goalsList} numberOfLines={1}>
              {goalsText}
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={24} color={Tints.textMuted} />
        </Pressable>

        {/* My reviews */}
        <Text style={styles.sectionTitle} accessibilityRole="header">
          Recent reviews
        </Text>
        {myReviews.length > 0 ? (
          <View style={styles.reviews}>
            {myReviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </View>
        ) : (
          <Text style={styles.noReviews}>{"You haven't reviewed any dishes yet"}</Text>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

function Count({ value, label }: { value: number; label: string }) {
  return (
    <View style={styles.count} accessible accessibilityLabel={`${value} ${label}`}>
      <Text style={styles.countValue}>{value}</Text>
      <Text style={styles.countLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },

  header: { paddingTop: 13, paddingLeft: 17.5 },
  title: { ...Type.title, letterSpacing: -0.8 },
  gear: {
    position: 'absolute',
    top: 23,
    right: 22,
    width: GEAR_SIZE,
    height: GEAR_SIZE,
    borderRadius: GEAR_SIZE / 2,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Tints.neutralFill,
  },
  gearPressed: { backgroundColor: Colors.border },

  identity: { alignItems: 'center', marginTop: 14 },
  name: { fontFamily: Fonts.semiBold, fontSize: 20, lineHeight: 26, marginTop: 2.5, color: Colors.textPrimary },
  handle: { fontFamily: Fonts.regular, fontSize: 16, lineHeight: 22, marginTop: 2, color: Tints.textMuted },

  counts: { flexDirection: 'row', justifyContent: 'center', marginTop: 17.5 },
  count: { width: 75, alignItems: 'center' },
  countValue: { fontFamily: Fonts.regular, fontSize: 16, lineHeight: 18, color: Colors.textPrimary },
  countLabel: { fontFamily: Fonts.semiBold, fontSize: 16, lineHeight: 18, marginTop: 1, color: Colors.textPrimary },

  goals: {
    height: 69,
    marginTop: 17,
    marginHorizontal: 16.5,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 19.5,
    paddingRight: 10,
    borderRadius: Radius.pill,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Status.okFill,
  },
  goalsPressed: { opacity: 0.75 },
  goalsText: { flex: 1 },
  goalsTitle: { ...Type.subheading, fontSize: 19 },
  goalsList: { ...Type.body, marginLeft: 2.5 },

  sectionTitle: { ...Type.subheading, fontSize: 19, marginTop: 17, marginLeft: 23.5 },
  reviews: { gap: 12.5, marginTop: 10, marginLeft: 23, marginRight: 25 },
  noReviews: { ...Type.body, color: Tints.textMuted, marginTop: 10, marginLeft: 23.5 },
});
