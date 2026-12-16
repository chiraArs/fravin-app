import { StyleSheet, Text, View } from 'react-native';

import { Avatar } from '@/components/avatar';
import { StarRating } from '@/components/star-rating';
import { Colors, Fonts, Tints } from '@/constants/theme';
import type { Review } from '@/data/types';
import { CURRENT_USER_ID, getUser } from '@/data/users';
import { formatShortDate } from '@/utils/format';

/** One line in the Reviews tab: avatar, name (+ YOU badge), date and stars (design 07). */
export function ReviewRow({ review }: { review: Review }) {
  const user = getUser(review.userId);
  const isMe = review.userId === CURRENT_USER_ID;
  const date = formatShortDate(review.date);

  return (
    <View
      style={styles.row}
      accessible
      accessibilityLabel={`${user.name}${isMe ? ' (you)' : ''}, ${date}, ${review.rating} out of 5 stars`}>
      <Avatar user={user} size={38} />
      <View style={styles.text}>
        <View style={styles.nameRow}>
          <Text style={styles.name} numberOfLines={1}>
            {user.name}
          </Text>
          {isMe && (
            <View style={styles.youBadge}>
              <Text style={styles.youText}>YOU</Text>
            </View>
          )}
        </View>
        <Text style={styles.date}>{date}</Text>
      </View>
      <StarRating rating={review.rating} size={15} gap={1} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    minHeight: 75,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginHorizontal: 5.5,
    paddingLeft: 27.5,
    paddingRight: 22.5,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  text: { flex: 1, gap: 2 },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 11 },
  name: { flexShrink: 1, fontFamily: Fonts.semiBold, fontSize: 16, lineHeight: 22, color: Colors.textPrimary },
  youBadge: {
    height: 23,
    justifyContent: 'center',
    paddingHorizontal: 6,
    borderRadius: 4,
    backgroundColor: Colors.saffron,
  },
  // Dark text: white on saffron is below 4.5:1 contrast.
  youText: { fontFamily: Fonts.medium, fontSize: 13, color: Colors.textPrimary },
  date: { fontFamily: Fonts.regular, fontSize: 15, lineHeight: 20, color: Tints.textMuted },
});
