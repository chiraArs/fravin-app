import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/button';
import { FilterChip } from '@/components/filter-chip';
import { ScreenHeader } from '@/components/screen-header';
import { StatusBarMock } from '@/components/status-bar-mock';
import { SuccessTick } from '@/components/success-tick';
import { TopSheet } from '@/components/top-sheet';
import { Colors, Fonts, Type } from '@/constants/theme';
import { ALLERGIES, DIETS } from '@/data/types';
import { useAppState } from '@/state/app-state';

const BUTTON_HEIGHT = 54;
const GRID_SIDE = 30.5;
const GRID_GAP = 14.5;
const COLUMNS = 3;
/** How long "Changes saved!" stays before closing by itself (design 14 → back to 13). */
const SAVED_MESSAGE_MS = 1800;

/** Adds the item if missing, removes it if present. */
function toggle<T>(list: T[], item: T): T[] {
  return list.includes(item) ? list.filter((x) => x !== item) : [...list, item];
}

export default function DietaryGoalsScreen() {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const { goals, saveGoals } = useAppState();

  // Three equal columns, as in the design (100 pt each on a 390 pt phone).
  const chipWidth = (width - GRID_SIDE * 2 - GRID_GAP * (COLUMNS - 1)) / COLUMNS;

  // Edited copy; only stored when "Save changes" is pressed.
  const [diets, setDiets] = useState(goals.diets);
  const [allergies, setAllergies] = useState(goals.allergies);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const buttonBottom = Math.max(insets.bottom, 14);

  useEffect(() => {
    if (!saved) return;
    const timer = setTimeout(() => setSaved(false), SAVED_MESSAGE_MS);
    return () => clearTimeout(timer);
  }, [saved]);

  const save = async () => {
    setSaving(true);
    try {
      await saveGoals({ diets, allergies });
      setSaved(true);
    } finally {
      setSaving(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
      <StatusBarMock />
      <ScrollView
        contentContainerStyle={{ paddingBottom: BUTTON_HEIGHT + buttonBottom + 24 }}
        showsVerticalScrollIndicator={false}>
        <ScreenHeader title="Dietary goals" />

        <Text style={[styles.heading, styles.dietHeading]} accessibilityRole="header">
          Diet
        </Text>
        <Text style={[styles.subtitle, styles.dietSubtitle]}>Please select your desired diet</Text>
        <View style={[styles.grid, styles.dietGrid]}>
          {DIETS.map((diet) => (
            <FilterChip
              key={diet}
              label={diet}
              selected={diets.includes(diet)}
              onPress={() => setDiets((list) => toggle(list, diet))}
              compact
              style={{ width: chipWidth }}
            />
          ))}
        </View>

        <Text style={[styles.heading, styles.allergyHeading]} accessibilityRole="header">
          Allergies
        </Text>
        <Text style={[styles.subtitle, styles.allergySubtitle]}>Please select all applicable allergies</Text>
        <View style={[styles.grid, styles.allergyGrid]}>
          {ALLERGIES.map((allergy) => (
            <FilterChip
              key={allergy}
              label={allergy}
              selected={allergies.includes(allergy)}
              onPress={() => setAllergies((list) => toggle(list, allergy))}
              compact
              style={{ width: chipWidth }}
            />
          ))}
        </View>
      </ScrollView>

      <Button
        label={saving ? 'Saving…' : 'Save changes'}
        onPress={save}
        disabled={saving}
        style={[styles.save, { bottom: buttonBottom }]}
      />

      {/* Design 14 */}
      <TopSheet visible={saved} onRequestClose={() => setSaved(false)}>
        <View style={styles.savedContent} accessibilityLiveRegion="polite">
          <SuccessTick />
          <Text style={styles.savedTitle}>Changes saved!</Text>
          <Text style={styles.savedText}>{"We'll flag dishes that don't fit."}</Text>
        </View>
      </TopSheet>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },

  heading: { fontFamily: Fonts.bold, fontSize: 25, lineHeight: 30, letterSpacing: -0.5, color: Colors.textPrimary },
  subtitle: { ...Type.body },
  dietHeading: { marginTop: 32.5, marginLeft: 26 },
  dietSubtitle: { marginLeft: 25.5 },
  allergyHeading: { marginTop: 48.5, marginLeft: 22.5 },
  allergySubtitle: { marginLeft: 22.5 },

  // Three chips per row, as in the design.
  grid: { flexDirection: 'row', flexWrap: 'wrap', columnGap: GRID_GAP, rowGap: 30, marginHorizontal: GRID_SIDE },
  dietGrid: { marginTop: 19.5 },
  allergyGrid: { marginTop: 25 },

  save: { position: 'absolute', left: 16, right: 16 },

  savedContent: { alignItems: 'center' },
  savedTitle: { ...Type.body, fontSize: 17, marginTop: 4.5, textAlign: 'center' },
  savedText: { ...Type.body, fontSize: 15, marginTop: 19, textAlign: 'center' },
});
