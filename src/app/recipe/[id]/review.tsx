import Ionicons from '@expo/vector-icons/Ionicons';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Platform, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { BackButton } from '@/components/back-button';
import { Button } from '@/components/button';
import { CenterSheet } from '@/components/center-sheet';
import { RecipeSummaryCard } from '@/components/recipe-card';
import { StarPicker } from '@/components/star-picker';
import { StatusBarMock } from '@/components/status-bar-mock';
import { SuccessTick } from '@/components/success-tick';
import { Colors, Fonts, Tints, Type } from '@/constants/theme';
import { getRecipe } from '@/data/recipes';
import type { Recipe } from '@/data/types';
import { useAppState } from '@/state/app-state';

const BUTTON_HEIGHT = 54;

export default function SubmitReviewScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const recipe = getRecipe(id);
  return recipe ? <ReviewForm recipe={recipe} /> : <RecipeNotFound />;
}

function ReviewForm({ recipe }: { recipe: Recipe }) {
  const insets = useSafeAreaInsets();
  const { addReview } = useAppState();

  const [rating, setRating] = useState(0);
  const [text, setText] = useState('');
  const [showError, setShowError] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const buttonBottom = Math.max(insets.bottom, 18);

  const pickRating = (n: number) => {
    setRating(n);
    setShowError(false);
  };

  const submit = async () => {
    // Design 09: a rating is required; the comment is optional.
    if (rating === 0) {
      setShowError(true);
      return;
    }
    setSubmitting(true);
    try {
      await addReview({ recipeId: recipe.id, rating, text });
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  // Back to the recipe, which is still on its Reviews tab and now lists this review.
  const backToReviews = () => {
    setSubmitted(false);
    router.back();
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
      <StatusBarMock />
      <ScrollView
        contentContainerStyle={{ paddingTop: 11.5, paddingBottom: BUTTON_HEIGHT + buttonBottom + 24 }}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        showsVerticalScrollIndicator={false}>
        <BackButton style={styles.back} />

        <Text style={[styles.heading, styles.rateHeading]} accessibilityRole="header">
          Rate this dish…
        </Text>
        <View style={styles.card}>
          <RecipeSummaryCard recipe={recipe} />
        </View>

        <View style={styles.stars}>
          <StarPicker value={rating} onChange={pickRating} invalid={showError} />
        </View>

        {/* Space is always kept for the message, so nothing jumps when it appears. */}
        <View style={styles.errorRow} accessibilityLiveRegion="assertive">
          {showError && (
            <>
              <Ionicons name="warning-outline" size={22} color={Colors.brandPrimary} />
              <Text style={styles.errorText}>please select at least 1 star</Text>
            </>
          )}
        </View>

        <Text style={[styles.heading, styles.moreHeading]} accessibilityRole="header">
          Tell us more…
        </Text>
        <TextInput
          value={text}
          onChangeText={setText}
          multiline
          // Web text areas start two lines tall; the design's box is one line.
          {...(Platform.OS === 'web' ? { numberOfLines: 1 } : {})}
          maxLength={500}
          accessibilityLabel="Tell us more about this dish (optional)"
          selectionColor={Colors.brandPrimary}
          cursorColor={Colors.brandPrimary}
          style={[styles.input, Platform.OS === 'web' && webNoOutline]}
        />
      </ScrollView>

      <Button
        label={submitting ? 'Submitting…' : 'Submit review'}
        onPress={submit}
        disabled={submitting}
        style={[styles.submit, { bottom: buttonBottom }]}
      />

      {/* Design 10 */}
      <CenterSheet visible={submitted} onRequestClose={backToReviews}>
        <View style={styles.thanks} accessibilityLiveRegion="polite">
          <SuccessTick />
          <Text style={styles.thanksTitle}>Thanks for your review!</Text>
          <Text style={styles.thanksText}>your rating is now visible for other cooks</Text>
        </View>
        <Button label="Back to reviews" onPress={backToReviews} style={styles.thanksButton} />
      </CenterSheet>
    </SafeAreaView>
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

/** Hides the browser's blue focus ring. */
const webNoOutline = { outlineStyle: 'none' } as object;

const INPUT_HEIGHT = 49;

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  back: { marginLeft: 15.5 },

  heading: { ...Type.subheading, fontSize: 19, letterSpacing: -0.3 },
  rateHeading: { marginTop: 23, marginLeft: 19.5, marginBottom: 11 },

  card: { marginHorizontal: 16.5 },
  stars: { marginTop: 41.5, paddingHorizontal: 16 },
  errorRow: {
    height: 22,
    marginTop: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  errorText: { fontFamily: Fonts.medium, fontSize: 16, lineHeight: 22, color: Colors.brandPrimary },

  moreHeading: { marginTop: 34.5, marginLeft: 19 },
  input: {
    minHeight: INPUT_HEIGHT,
    maxHeight: 140,
    marginTop: 15,
    marginLeft: 12.5,
    marginRight: 20.5,
    paddingHorizontal: 20,
    paddingTop: 13,
    paddingBottom: 13,
    borderRadius: INPUT_HEIGHT / 2,
    borderWidth: 1,
    borderColor: Colors.textPrimary,
    backgroundColor: Colors.surface,
    fontFamily: Fonts.regular,
    fontSize: 16,
    lineHeight: 22,
    color: Colors.textPrimary,
    textAlignVertical: 'top',
  },

  submit: { position: 'absolute', left: 13, right: 19 },

  thanks: { alignItems: 'center', paddingTop: 35 },
  thanksTitle: { ...Type.subheading, fontSize: 20, lineHeight: 26, marginTop: 15.5, textAlign: 'center' },
  thanksText: { ...Type.body, marginTop: 3, textAlign: 'center' },
  thanksButton: { marginTop: 33.5, marginBottom: -4 },

  notFound: { padding: 16, gap: 8 },
  notFoundTitle: { marginTop: 16 },
});
