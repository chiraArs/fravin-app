import Ionicons from '@expo/vector-icons/Ionicons';
import { useRef, useState, type ComponentRef } from 'react';
import { Platform, Pressable, StyleSheet, TextInput, View, type StyleProp, type ViewStyle } from 'react-native';

import { Colors, Fonts, MinTouch, Radius, Tints } from '@/constants/theme';

const CLEAR_SIZE = 22;

type Props = {
  value: string;
  onChangeText: (text: string) => void;
  autoFocus?: boolean;
  style?: StyleProp<ViewStyle>;
};

/**
 * Text search box (design 02). Red border and red magnifier while typing,
 * and a round × button that clears the text.
 */
export function SearchField({ value, onChangeText, autoFocus, style }: Props) {
  const inputRef = useRef<ComponentRef<typeof TextInput>>(null);
  const [focused, setFocused] = useState(!!autoFocus);
  const accent = focused ? Colors.brandPrimary : Colors.textPrimary;

  const clear = () => {
    onChangeText('');
    inputRef.current?.focus();
  };

  return (
    <View style={[styles.field, focused && styles.fieldFocused, style]}>
      <Ionicons name="search-outline" size={24} color={accent} />
      <TextInput
        ref={inputRef}
        value={value}
        onChangeText={onChangeText}
        autoFocus={autoFocus}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        placeholder="Search dishes or ingredients"
        placeholderTextColor={Tints.textMuted}
        selectionColor={Colors.brandPrimary}
        cursorColor={Colors.brandPrimary}
        returnKeyType="search"
        autoCorrect={false}
        autoCapitalize="none"
        accessibilityLabel="Search dishes or ingredients"
        style={[styles.input, Platform.OS === 'web' && webNoOutline]}
      />
      {value.length > 0 && (
        <Pressable
          onPress={clear}
          accessibilityRole="button"
          accessibilityLabel="Clear search"
          // 22 pt circle; extend touch area to 44 pt.
          hitSlop={(MinTouch - CLEAR_SIZE) / 2}
          style={({ pressed }) => [styles.clear, pressed && styles.clearPressed]}>
          <Ionicons name="close" size={16} color={Colors.textPrimary} />
        </Pressable>
      )}
    </View>
  );
}

/** Hides the browser's blue focus ring; the red border shows focus instead. */
const webNoOutline = { outlineStyle: 'none' } as object;

const styles = StyleSheet.create({
  field: {
    height: 53,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingLeft: 17,
    paddingRight: 17,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.surface,
  },
  fieldFocused: { borderWidth: 1.5, borderColor: Colors.brandPrimary },
  input: {
    flex: 1,
    alignSelf: 'stretch',
    fontFamily: Fonts.regular,
    fontSize: 16,
    color: Colors.textPrimary,
    padding: 0,
  },
  clear: {
    width: CLEAR_SIZE,
    height: CLEAR_SIZE,
    borderRadius: CLEAR_SIZE / 2,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.backgroundTint,
  },
  clearPressed: { backgroundColor: Colors.border },
});
