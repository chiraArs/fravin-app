import { StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/button';
import { CenterSheet } from '@/components/center-sheet';
import { LoadingDots } from '@/components/loading-dots';
import { SuccessTick } from '@/components/success-tick';
import { Type } from '@/constants/theme';

export type SaveStatus = 'saving' | 'saved';

type Props = {
  /** null = hidden. */
  status: SaveStatus | null;
  onCheckCookbook: () => void;
  onKeepBrowsing: () => void;
};

/** "Saving to cookbook…" (design 04), then "Saved to your cookbook!" (design 05). */
export function SaveSheet({ status, onCheckCookbook, onKeepBrowsing }: Props) {
  return (
    <CenterSheet
      visible={status !== null}
      // While saving the sheet cannot be closed; once saved, Android back = Keep browsing.
      onRequestClose={status === 'saved' ? onKeepBrowsing : undefined}>
      {status === 'saving' && (
        <View style={styles.center} accessibilityLiveRegion="polite" accessibilityLabel="Saving to cookbook">
          <LoadingDots />
          <Text style={[styles.message, styles.savingMessage]}>Saving to cookbook...</Text>
        </View>
      )}

      {status === 'saved' && (
        <View>
          <View style={styles.center} accessibilityLiveRegion="polite">
            <SuccessTick />
            <Text style={[styles.message, styles.savedMessage]}>Saved to your cookbook!</Text>
          </View>
          <Button label="Check cookbook" onPress={onCheckCookbook} style={styles.firstButton} />
          <Button label="Keep browsing" variant="secondary" onPress={onKeepBrowsing} style={styles.secondButton} />
        </View>
      )}
    </CenterSheet>
  );
}

const styles = StyleSheet.create({
  center: { alignItems: 'center' },
  message: { ...Type.body, fontSize: 17, textAlign: 'center' },
  savingMessage: { marginTop: 20 },
  savedMessage: { marginTop: 10 },
  firstButton: { marginTop: 28 },
  secondButton: { marginTop: 8 },
});
