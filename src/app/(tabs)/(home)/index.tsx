import Ionicons from '@expo/vector-icons/Ionicons';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { FilterChip } from '@/components/filter-chip';
import { RecipeCard } from '@/components/recipe-card';
import { StatusBarMock } from '@/components/status-bar-mock';
import { useTabBarSpace } from '@/components/tab-bar';
import { Colors, Fonts, Radius, Tints, Type } from '@/constants/theme';
import { getRecipe, POPULAR_RECIPE_IDS } from '@/data/recipes';
import type { Diet, Recipe } from '@/data/types';
import { CURRENT_USER_ID, getUser } from '@/data/users';

/** Chip order: the three shown in the design first, then the rest of the diets. */
const FILTER_DIETS: Diet[] = [
  'Vegetarian',
  'Balanced',
  'Gluten-free',
  'Vegan',
  'Pescatarian',
  'Low-carb',
  'Keto',
  'No sugar',
];

const POPULAR: Recipe[] = POPULAR_RECIPE_IDS.map(getRecipe).filter((r): r is Recipe => !!r);

export default function HomeScreen() {
  const tabSpace = useTabBarSpace();
  const firstName = getUser(CURRENT_USER_ID).name.split(' ')[0];

  // Empty selection = "All".
  const [selected, setSelected] = useState<Diet[]>([]);

  const toggleDiet = (diet: Diet) =>
    setSelected((list) => (list.includes(diet) ? list.filter((d) => d !== diet) : [...list, diet]));

  // A dish is shown if it fits any of the selected diets.
  const dishes =
    selected.length === 0 ? POPULAR : POPULAR.filter((r) => selected.some((d) => r.diets.includes(d)));

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
      <StatusBarMock />
      <ScrollView
        contentContainerStyle={{ paddingBottom: tabSpace }}
        showsVerticalScrollIndicator={false}>
        {/* Greeting + logo */}
        <View style={styles.header}>
          <View style={styles.greeting}>
            <Text style={Type.hero} accessibilityRole="header">
              Hello {firstName},
            </Text>
            <Text style={Type.body}>What are you craving today?</Text>
          </View>
          <Image
            source={require('@/assets/images/logo.png')}
            style={styles.logo}
            contentFit="contain"
            accessibilityLabel="Fravîn logo"
          />
        </View>

        {/* Search: opens the Search screen (design 02) */}
        <Pressable
          onPress={() => router.push('/search')}
          accessibilityRole="button"
          accessibilityLabel="Search dishes or ingredients"
          accessibilityHint="Opens search"
          style={({ pressed }) => [styles.search, pressed && styles.searchPressed]}>
          <Ionicons name="search-outline" size={24} color={Colors.textPrimary} />
          <Text style={styles.searchPlaceholder} numberOfLines={1}>
            Search dishes or ingredients
          </Text>
        </Pressable>

        {/* Diet filters */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.chipsScroll}
          contentContainerStyle={styles.chips}>
          <FilterChip label="All" selected={selected.length === 0} onPress={() => setSelected([])} />
          {FILTER_DIETS.map((diet) => (
            <FilterChip
              key={diet}
              label={diet}
              selected={selected.includes(diet)}
              onPress={() => toggleDiet(diet)}
            />
          ))}
        </ScrollView>

        {/* Popular dishes */}
        <Text style={styles.sectionTitle} accessibilityRole="header">
          Popular Kurdish dishes.
        </Text>
        <View style={styles.list}>
          {dishes.map((recipe) => (
            <RecipeCard
              key={recipe.id}
              recipe={recipe}
              onPress={() => router.push({ pathname: '/recipe/[id]', params: { id: recipe.id } })}
            />
          ))}
          {dishes.length === 0 && (
            <View style={styles.empty} accessibilityLiveRegion="polite">
              <Text style={styles.emptyTitle}>No dishes found</Text>
              <Text style={styles.emptyText}>Try another diet filter</Text>
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingTop: 20,
    paddingLeft: 20,
    paddingRight: 28,
  },
  greeting: { flex: 1, gap: 6 },
  logo: { width: 65, height: 58, marginTop: 12, borderRadius: 12 },
  search: {
    height: 53,
    marginTop: 11,
    marginLeft: 14,
    marginRight: 23,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 17,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.surface,
  },
  searchPressed: { backgroundColor: Colors.backgroundTint },
  searchPlaceholder: {
    flex: 1,
    fontFamily: Fonts.regular,
    fontSize: 16,
    lineHeight: 22,
    color: Tints.textMuted,
  },
  chipsScroll: { marginTop: 9 },
  chips: { paddingLeft: 10, paddingRight: 20, gap: 16, paddingVertical: 2 },
  sectionTitle: {
    ...Type.subheading,
    fontSize: 19,
    letterSpacing: -0.3,
    marginTop: 24,
    marginLeft: 14,
  },
  list: { marginTop: 9, marginLeft: 14, marginRight: 20, gap: 16 },
  empty: { alignItems: 'center', paddingVertical: 32, gap: 4 },
  emptyTitle: { ...Type.subheading },
  emptyText: { ...Type.body, color: Tints.textMuted },
});
