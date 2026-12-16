import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Avatar } from '@/components/avatar';
import { StarRating } from '@/components/star-rating';
import { Colors, Fonts, Tints } from '@/constants/theme';
import { getRecipe } from '@/data/recipes';
import type { Review } from '@/data/types';
import { getUser } from '@/data/users';
import { formatShortDate } from '@/utils/format';

/** Reviews longer than this are cut to two lines with "Read more". */
const LONG_REVIEW_CHARS = 90;

/**
 * White card for one of my reviews (design 11): avatar, dish name, date, stars,
 * then the review text cut to two lines with "Read more" to show it all.
 */
export function ReviewCard({ review }: { review: Review }) {
  const [expanded, setExpanded] = useState(false);
  const user = getUser(review.userId);
  const dish = getRecipe(review.recipeId)?.name ?? 'Unknown dish';
  const date = formatShortDate(review.date);
  const text = review.text.trim();
  const isLong = text.length > LONG_REVIEW_CHARS;

  return (
    <View style={styles.card}>
      <View
        style={styles.header}
        accessible
        accessibilityLabel={`${dish}, ${date}, ${review.rating} out of 5 stars`}>
        <Avatar user={user} size={38} />
        <View style={styles.titles}>
          <Text style={styles.dish} numberOfLines={1}>
            {dish}
          </Text>
          <Text style={styles.date}>{date}</Text>
        </View>
        <StarRating rating={review.rating} size={15} gap={1} />
      </View>

      {text.length > 0 && (
        <Text style={styles.body} numberOfLines={expanded ? undefined : 2}>
          {text}
        </Text>
      )}

      {isLong && (
        <Pressable
          onPress={() => setExpanded((e) => !e)}
          accessibilityRole="button"
          accessibilityLabel={expanded ? 'Show less of this review' : 'Read the whole review'}
          hitSlop={10}
          style={({ pressed }) => [styles.more, pressed && styles.morePressed]}>
          <Text style={styles.moreText}>{expanded ? 'Show less' : 'Read more'}</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    paddingTop: 9,
    paddingLeft: 6,
    paddingRight: 8,
    paddingBottom: 2,
    backgroundColor: Colors.surface,
    shadowColor: Colors.textPrimary,
    shadowOpacity: 0.18,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  header: { flexDirection: 'row', alignItems: 'center', paddingLeft: 10, paddingRight: 6 },
  titles: { flex: 1, marginLeft: 15.5, marginTop: -4 },
  dish: { fontFamily: Fonts.medium, fontSize: 17, lineHeight: 22, color: Colors.textPrimary },
  date: { fontFamily: Fonts.regular, fontSize: 16, lineHeight: 20, marginTop: 2.5, color: Tints.textMuted },
  // 15 pt with slightly tight spacing fits as many words per line as the Figma text.
  body: { fontFamily: Fonts.regular, fontSize: 15, lineHeight: 24, letterSpacing: -0.3, marginTop: 10, color: Colors.textPrimary },
  more: { alignSelf: 'flex-end' },
  morePressed: { opacity: 0.6 },
  moreText: { fontFamily: Fonts.regular, fontSize: 16, lineHeight: 24, color: Colors.brandPrimary },
});
