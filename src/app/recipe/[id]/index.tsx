import Ionicons from '@expo/vector-icons/Ionicons';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { Image } from 'expo-image';
import { router, useLocalSearchParams } from 'expo-router';
import { useState, type ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { Avatar } from '@/components/avatar';
import { BackButton } from '@/components/back-button';
import { Button } from '@/components/button';
import { DietFlagPill } from '@/components/diet-flag';
import { ReviewRow } from '@/components/review-row';
import { SaveSheet, type SaveStatus } from '@/components/save-sheet';
import { StarRating } from '@/components/star-rating';
import { StatusBarMock } from '@/components/status-bar-mock';
import { Colors, Fonts, Radius, Tints, Type } from '@/constants/theme';
import { getRecipe } from '@/data/recipes';
import type { Recipe } from '@/data/types';
import { getUser } from '@/data/users';
import { useAppState } from '@/state/app-state';
import { checkRecipe } from '@/utils/diet-check';

type Tab = 'recipe' | 'reviews';

const HERO_HEIGHT = 388;
const BUTTON_HEIGHT = 54;

export default function RecipeScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const recipe = getRecipe(id);
  return recipe ? <RecipeDetail recipe={recipe} /> : <RecipeNotFound />;
}

function RecipeDetail({ recipe }: { recipe: Recipe }) {
  const insets = useSafeAreaInsets();
  const { saveRecipe, reviewsFor, ratingFor, goals } = useAppState();
  const [tab, setTab] = useState<Tab>('recipe');
  const [saveStatus, setSaveStatus] = useState<SaveStatus | null>(null);

  const author = getUser(recipe.authorId);
  const { rating, count } = ratingFor(recipe.id);
  const flags = checkRecipe(recipe, goals);
  const reviews = reviewsFor(recipe.id);

  // Button floats 11 pt above the bottom edge (or above the home indicator).
  const buttonBottom = Math.max(insets.bottom, 11);

  const addToCookbook = async () => {
    setSaveStatus('saving');
    try {
      await saveRecipe(recipe.id);
      setSaveStatus('saved');
    } catch {
      setSaveStatus(null);
    }
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
      <StatusBarMock />
      <ScrollView
        contentContainerStyle={{ paddingBottom: BUTTON_HEIGHT + buttonBottom + 24 }}
        showsVerticalScrollIndicator={false}>
        {/* Photo with back button */}
        <View style={styles.hero}>
          <Image
            source={recipe.image as number}
            style={StyleSheet.absoluteFill}
            contentFit="cover"
            accessibilityLabel={`Photo of ${recipe.name}`}
          />
          <BackButton style={styles.back} />
        </View>

        <View style={styles.card}>
          {/* Name, cook, rating */}
          <Text style={[Type.recipeTitle, styles.title]} accessibilityRole="header">
            {recipe.name}
          </Text>
          <View style={styles.authorRow}>
            <View style={styles.author}>
              <Avatar user={author} size={33} />
              <Text style={styles.authorName}>By: {author.name}</Text>
            </View>
            <View style={styles.rating}>
              <StarRating rating={rating} />
              <Text style={styles.ratingCount} accessibilityLabel={`${count} ratings`}>
                ({count})
              </Text>
            </View>
          </View>

          {/* Time, calories, servings */}
          <View style={styles.stats}>
            <Stat icon={<Ionicons name="time-outline" size={22} color={Tints.textMuted} />} label={`${recipe.minutes} min`} />
            <Stat icon={<MaterialCommunityIcons name="chef-hat" size={21} color={Tints.textMuted} />} label={`${recipe.kcal} kcal`} />
            <Stat icon={<Ionicons name="people-outline" size={22} color={Tints.textMuted} />} label={`Serves ${recipe.serves} people`} />
          </View>

          {/* Recipe / Reviews tabs */}
          <View style={styles.tabs} accessibilityRole="tablist">
            <TabButton label="Recipe" width={125} active={tab === 'recipe'} onPress={() => setTab('recipe')} />
            <TabButton label="Reviews" width={135} active={tab === 'reviews'} onPress={() => setTab('reviews')} />
          </View>

          <View style={styles.panel}>
            {tab === 'recipe' ? (
              <View style={styles.recipePanel}>
                {flags.length > 0 && (
                  <View style={styles.flags}>
                    {flags.map((flag) => (
                      <DietFlagPill key={flag.label} flag={flag} />
                    ))}
                  </View>
                )}

                <Text style={[styles.listText, styles.listHeading]}>Ingredients:</Text>
                {recipe.ingredients.map((item) => (
                  <View key={item} style={styles.bulletRow}>
                    <Text style={[styles.listText, styles.bullet]}>•</Text>
                    <Text style={[styles.listText, styles.bulletText]}>{item}</Text>
                  </View>
                ))}

                <Text style={[styles.listText, styles.stepsHeading]}>Steps:</Text>
                {recipe.steps.map((step, i) => (
                  <Text key={step} style={[styles.listText, styles.step]}>
                    {i + 1}. {step}
                  </Text>
                ))}
              </View>
            ) : reviews.length > 0 ? (
              reviews.map((review) => <ReviewRow key={review.id} review={review} />)
            ) : (
              <Text style={styles.noReviews}>No reviews yet</Text>
            )}
          </View>
        </View>
      </ScrollView>

      {/* Floating action button: changes with the tab (designs 03 and 07) */}
      {tab === 'recipe' ? (
        <Button
          label="Add to cookbook"
          onPress={addToCookbook}
          style={[styles.floatingButton, { left: 11, right: 21, bottom: buttonBottom }]}
        />
      ) : (
        <Button
          label="Write a review"
          onPress={() => router.push({ pathname: '/recipe/[id]/review', params: { id: recipe.id } })}
          style={[styles.floatingButton, { left: 14, right: 18, bottom: buttonBottom }]}
        />
      )}

      <SaveSheet
        status={saveStatus}
        onCheckCookbook={() => {
          setSaveStatus(null);
          router.dismissTo('/cookbook');
        }}
        onKeepBrowsing={() => {
          setSaveStatus(null);
          router.dismissTo('/');
        }}
      />
    </SafeAreaView>
  );
}

function Stat({ icon, label }: { icon: ReactNode; label: string }) {
  return (
    <View style={styles.stat}>
      {icon}
      <Text style={styles.statText}>{label}</Text>
    </View>
  );
}

type TabButtonProps = { label: string; width: number; active: boolean; onPress: () => void };

function TabButton({ label, width, active, onPress }: TabButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="tab"
      accessibilityState={{ selected: active }}
      style={({ pressed }) => [styles.tab, { width }, active && styles.tabActive, pressed && !active && styles.tabPressed]}>
      <Text style={styles.tabText}>{label}</Text>
    </Pressable>
  );
}

function RecipeNotFound() {
  return (
    <SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
      <StatusBarMock />
      <View style={styles.notFound}>
        <BackButton />
        <Text style={[Type.heading, styles.notFoundTitle]}>Recipe not found</Text>
        <Text style={[Type.body, { color: Tints.textMuted }]}>This dish may have been removed.</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },

  hero: { height: HERO_HEIGHT, backgroundColor: Colors.backgroundTint },
  back: { position: 'absolute', top: 14.5, left: 15.5 },

  card: {
    marginTop: -10,
    marginHorizontal: 10.5,
    borderTopLeftRadius: Radius.xl,
    borderTopRightRadius: Radius.xl,
    backgroundColor: Colors.surface,
  },
  title: { paddingTop: 19, paddingLeft: 12.5 },
  authorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 4,
    paddingLeft: 8,
    paddingRight: 18.5,
  },
  author: { flexDirection: 'row', alignItems: 'center', gap: 8.5, flexShrink: 1 },
  authorName: { fontFamily: Fonts.medium, fontSize: 17, lineHeight: 22, color: Tints.textMuted },
  rating: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: -6 },
  ratingCount: { ...Type.body, fontSize: 17 },

  // One line, as in Figma: 15 pt text and 28 pt gaps fit a 390 pt-wide phone.
  stats: { flexDirection: 'row', alignItems: 'center', gap: 28, marginTop: 24, paddingLeft: 4.5, paddingRight: 8 },
  stat: { flexDirection: 'row', alignItems: 'center', gap: 3, flexShrink: 1 },
  statText: { ...Type.body, fontSize: 15, letterSpacing: -0.2, flexShrink: 1 },

  tabs: {
    flexDirection: 'row',
    height: 64,
    marginTop: 12,
    borderTopLeftRadius: Radius.lg,
    borderTopRightRadius: Radius.lg,
    backgroundColor: Colors.backgroundTint,
  },
  tab: { alignItems: 'center', justifyContent: 'center', borderTopLeftRadius: Radius.lg, borderTopRightRadius: Radius.lg },
  tabActive: { backgroundColor: Colors.surface },
  tabPressed: { backgroundColor: Colors.border },
  tabText: { fontFamily: Fonts.regular, fontSize: 19, lineHeight: 24, color: Colors.textPrimary },

  panel: {
    borderWidth: 1,
    borderTopWidth: 0,
    borderColor: Colors.border,
    backgroundColor: Colors.surface,
  },
  recipePanel: { paddingTop: 12, paddingHorizontal: 14, paddingBottom: 16 },
  // Side by side as in Figma; only wraps if a label is unusually long.
  flags: { flexDirection: 'row', flexWrap: 'wrap', columnGap: 18, rowGap: 10 },
  listText: { fontFamily: Fonts.regular, fontSize: 16, lineHeight: 18, color: Colors.textPrimary },
  listHeading: { marginTop: 16 },
  bulletRow: { flexDirection: 'row' },
  bullet: { marginLeft: 10, width: 13 },
  bulletText: { flex: 1 },
  stepsHeading: { marginTop: 18 },
  step: { lineHeight: 22, marginTop: 4 },
  noReviews: { ...Type.body, color: Tints.textMuted, textAlign: 'center', paddingVertical: 32 },

  floatingButton: { position: 'absolute' },

  notFound: { padding: 16, gap: 8 },
  notFoundTitle: { marginTop: 16 },
});
