import { router } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BackButton } from '@/components/back-button';
import { EmptyState, MagnifierIcon } from '@/components/empty-state';
import { RecipeCard } from '@/components/recipe-card';
import { SearchField } from '@/components/search-field';
import { StatusBarMock } from '@/components/status-bar-mock';
import { useTabBarSpace } from '@/components/tab-bar';
import { Colors } from '@/constants/theme';
import { RECIPES } from '@/data/recipes';
import type { Recipe } from '@/data/types';

/** True if the dish name or any ingredient contains the search text. */
function matches(recipe: Recipe, query: string) {
  const q = query.toLowerCase();
  return recipe.name.toLowerCase().includes(q) || recipe.ingredients.some((i) => i.toLowerCase().includes(q));
}

export default function SearchScreen() {
  const tabSpace = useTabBarSpace();
  const [query, setQuery] = useState('');

  const trimmed = query.trim();
  const results = trimmed ? RECIPES.filter((r) => matches(r, trimmed)) : [];

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
      <StatusBarMock />
      <ScrollView
        contentContainerStyle={[styles.content, { paddingBottom: tabSpace }]}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        showsVerticalScrollIndicator={false}>
        <BackButton />
        <SearchField value={query} onChangeText={setQuery} autoFocus style={styles.search} />

        {trimmed.length > 0 && results.length === 0 && (
          <View style={styles.empty} accessibilityLiveRegion="polite">
            <EmptyState
              icon={<MagnifierIcon />}
              title="No dishes found"
              message="Try a Kurdish dish like Dolma or Kubba"
            />
          </View>
        )}

        {results.length > 0 && (
          <View style={styles.list}>
            {results.map((recipe) => (
              <RecipeCard
                key={recipe.id}
                recipe={recipe}
                onPress={() => router.push({ pathname: '/recipe/[id]', params: { id: recipe.id } })}
              />
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  content: { paddingTop: 11, paddingHorizontal: 16 },
  search: { marginTop: 6 },
  empty: { marginTop: 58 },
  list: { marginTop: 24, gap: 16 },
});
