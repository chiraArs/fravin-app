import { Image } from 'expo-image';
import type { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Tag } from '@/components/tag';
import { Colors, Fonts, Radius, Tints, Type } from '@/constants/theme';
import type { Recipe } from '@/data/types';
import { getUser } from '@/data/users';

const IMAGE_SIZE = 96;

type Props = {
  recipe: Recipe;
  onPress: () => void;
  /**
   * Optional button in the card's top-right corner (e.g. the bookmark on Cookbook, design 06).
   * It sits on top of the card, not inside it, so tapping it does not open the recipe.
   */
  trailing?: ReactNode;
};

/** White recipe card: square photo, name, "By: cook · time" and green tags (designs 01, 06). */
export function RecipeCard({ recipe, onPress, trailing }: Props) {
  const author = getUser(recipe.authorId).name;
  const meta = `By: ${author} · ${recipe.minutes} min`;

  return (
    <View>
      <Pressable
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel={`${recipe.name}. ${meta}. ${recipe.cardTags.join(', ')}`}
        accessibilityHint="Opens the recipe"
        style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
        {/* Recipe images are local require()s, which resolve to asset numbers. */}
        <Image source={recipe.image as number} style={styles.image} contentFit="cover" />
        <View style={[styles.text, !!trailing && styles.textBesideTrailing]}>
          <Text style={styles.name} numberOfLines={1}>
            {recipe.name}
          </Text>
          <Text style={styles.meta} numberOfLines={1}>
            {meta}
          </Text>
          <View style={styles.tags}>
            {recipe.cardTags.map((tag) => (
              <Tag key={tag} label={tag} />
            ))}
          </View>
        </View>
      </Pressable>
      {trailing && <View style={styles.trailing}>{trailing}</View>}
    </View>
  );
}

/** Non-tappable version without tags: shows which dish is being reviewed (design 08). */
export function RecipeSummaryCard({ recipe }: { recipe: Recipe }) {
  const author = getUser(recipe.authorId).name;
  const meta = `By: ${author} · ${recipe.minutes} min`;

  return (
    <View style={styles.card} accessible accessibilityLabel={`${recipe.name}. ${meta}`}>
      <Image source={recipe.image as number} style={styles.image} contentFit="cover" />
      <View style={styles.summaryText}>
        <Text style={styles.summaryName} numberOfLines={1}>
          {recipe.name}
        </Text>
        <Text style={styles.summaryMeta} numberOfLines={1}>
          {meta}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    minHeight: 127,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    paddingHorizontal: 12,
    paddingVertical: 15,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.surface,
  },
  pressed: { backgroundColor: Colors.backgroundTint },
  image: { width: IMAGE_SIZE, height: IMAGE_SIZE },
  // In the design the text block sits below the card's centre line.
  text: { flex: 1, paddingTop: 28 },
  // Keep long names from running under the corner button.
  textBesideTrailing: { paddingRight: 48 },
  name: { fontFamily: Fonts.semiBold, fontSize: 20, lineHeight: 26, color: Colors.textPrimary },
  meta: { ...Type.small, marginTop: 2 },
  tags: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 5 },
  trailing: { position: 'absolute', top: 10, right: 15.5 },
  summaryText: { flex: 1, gap: 1 },
  summaryName: { fontFamily: Fonts.bold, fontSize: 17, lineHeight: 22, color: Colors.textPrimary },
  summaryMeta: { fontFamily: Fonts.regular, fontSize: 15, lineHeight: 20, color: Tints.textMuted },
});
