import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BookmarkButton } from '@/components/bookmark-button';
import { EmptyState } from '@/components/empty-state';
import { FilterChip } from '@/components/filter-chip';
import { RecipeCard } from '@/components/recipe-card';
import { StatusBarMock } from '@/components/status-bar-mock';
import { useTabBarSpace } from '@/components/tab-bar';
import { Colors, Type } from '@/constants/theme';
import { getRecipe } from '@/data/recipes';
import type { Recipe } from '@/data/types';
import { useAppState } from '@/state/app-state';

type Filter = 'All' | 'Vegetarian' | 'Quick';
const FILTERS: Filter[] = ['All', 'Vegetarian', 'Quick'];

/** "Quick" = ready in an hour or less. */
const QUICK_MINUTES = 60;

function matchesFilter(recipe: Recipe, filter: Filter) {
  if (filter === 'Vegetarian') return recipe.diets.includes('Vegetarian');
  if (filter === 'Quick') return recipe.minutes <= QUICK_MINUTES;
  return true;
}

export default function CookbookScreen() {
  const tabSpace = useTabBarSpace();
  const { savedIds, unsaveRecipe } = useAppState();
  const [filter, setFilter] = useState<Filter>('All');

  // Saved order: oldest first, newly saved dishes at the end.
  const saved = savedIds.map(getRecipe).filter((r): r is Recipe => !!r);
  const shown = saved.filter((r) => matchesFilter(r, filter));

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
      <StatusBarMock />
      <ScrollView
        contentContainerStyle={[styles.content, { paddingBottom: tabSpace }]}
        showsVerticalScrollIndicator={false}>
        <Text style={styles.title} accessibilityRole="header">
          My Cookbook
        </Text>
        <Text style={styles.count}>
          {saved.length} saved {saved.length === 1 ? 'dish' : 'dishes'}
        </Text>

        <View style={styles.chips}>
          {FILTERS.map((f) => (
            <FilterChip key={f} label={f} selected={filter === f} onPress={() => setFilter(f)} />
          ))}
        </View>

        {shown.length > 0 ? (
          <View style={styles.list}>
            {shown.map((recipe) => (
              <RecipeCard
                key={recipe.id}
                recipe={recipe}
                onPress={() => router.push({ pathname: '/recipe/[id]', params: { id: recipe.id } })}
                trailing={<BookmarkButton recipeName={recipe.name} onPress={() => unsaveRecipe(recipe.id)} />}
              />
            ))}
          </View>
        ) : (
          <View style={styles.empty} accessibilityLiveRegion="polite">
            <EmptyState
              icon={
                <View style={styles.emptyIcon}>
                  <Ionicons name="bookmark-outline" size={56} color={Colors.textPrimary} />
                </View>
              }
              title={saved.length === 0 ? 'No saved dishes yet' : 'No dishes match this filter'}
              message={saved.length === 0 ? 'Tap "Add to cookbook" on a recipe to save it here' : 'Try another filter'}
            />
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  content: { paddingTop: 11.5 },
  title: { ...Type.title, fontSize: 30, lineHeight: 38, letterSpacing: -0.5, marginLeft: 20 },
  count: { ...Type.body, marginTop: 1.5, marginLeft: 20 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 17, marginTop: 15.5, marginLeft: 14, marginRight: 14 },
  list: { gap: 10, marginTop: 18, marginLeft: 14, marginRight: 19 },
  empty: { marginTop: 48, paddingHorizontal: 24 },
  emptyIcon: { ...StyleSheet.absoluteFill, alignItems: 'center', justifyContent: 'center' },
});
