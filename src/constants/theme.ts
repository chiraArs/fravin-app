import type { TextStyle } from 'react-native';

/**
 * Brand palette (BRIEF.md §4). Only these colours are used in the app.
 * Contrast notes (WCAG): white on saffron (2.2:1), olive on tint (4.3:1)
 * and olive on border (3.7:1) fail 4.5:1, so those pairs are never used for text.
 */
export const Colors = {
  textPrimary: '#2A1F1B',
  olive: '#4F7A3C',
  brandPrimary: '#A12B3C',
  saffron: '#E8A33D',
  border: '#E8DCCB',
  backgroundTint: '#F5ECDF',
  surface: '#FFFFFF',
  /** Page background behind all screens (lighter than backgroundTint, as in Figma). */
  background: '#FBF6EE',
} as const;

/** Dark overlay behind sheets: the text colour, made see-through. */
export const Scrim = 'rgba(42, 31, 27, 0.5)';

/**
 * See-through versions of palette colours, for the soft fills in the designs.
 * Contrast checked: brandPrimary on brandTint ≥ 5:1, olive on oliveTint (over white) 4.5:1,
 * textMuted on white ≈ 6:1.
 */
export const Tints = {
  /** Selected chip / active tab pill (pale pink). */
  brandTint: 'rgba(161, 43, 60, 0.12)',
  /** Green recipe tags (pale green). Keep ≤ 0.08 so olive text stays ≥ 4.5:1. */
  oliveTint: 'rgba(79, 122, 60, 0.08)',
  /** Secondary text such as placeholders and inactive tab labels. */
  textMuted: 'rgba(42, 31, 27, 0.7)',
  /** Resting dots of the loading animation (Saving to cookbook). */
  dotTint: 'rgba(161, 43, 60, 0.3)',
  /** Soft grey circle behind small icon buttons, e.g. Profile's settings gear (design 11). */
  neutralFill: 'rgba(42, 31, 27, 0.1)',
  /** Grey separator lines and row chevrons on Settings (design 12). Decorative, not text. */
  divider: 'rgba(42, 31, 27, 0.3)',
} as const;

/**
 * Diet-check colours sampled from the Figma Recipe design (03); not in the brief's palette.
 * Pill text is textPrimary (≥ 12:1 on both fills); the warning icon is ≥ 3:1 on its fill.
 */
export const Status = {
  /** "No added sugar" pill fill (pale green). */
  okFill: '#E4EFDC',
  /** "Contains: …" pill fill (pale peach). */
  warningFill: '#FDE7DB',
  /** Warning triangle (burnt orange). */
  warning: '#C2410C',
} as const;

/** Plus Jakarta Sans weights (keys match those loaded in app/_layout.tsx). */
export const Fonts = {
  regular: 'PlusJakartaSans_400Regular',
  medium: 'PlusJakartaSans_500Medium',
  semiBold: 'PlusJakartaSans_600SemiBold',
  bold: 'PlusJakartaSans_700Bold',
} as const;

/** Spacing scale in points (Figma frames are 390 pt wide). */
export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
} as const;

export const Radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  sheet: 40,
  pill: 999,
} as const;

/** Minimum tap target (BRIEF.md §5). */
export const MinTouch = 44;

/** Text styles measured from the Figma screenshots. */
export const Type = {
  /** "Hello Araz," greeting on Home (design 01). */
  hero: { fontFamily: Fonts.bold, fontSize: 44, lineHeight: 52, letterSpacing: -1, color: Colors.textPrimary },
  display: { fontFamily: Fonts.bold, fontSize: 40, lineHeight: 48, color: Colors.textPrimary },
  title: { fontFamily: Fonts.bold, fontSize: 32, lineHeight: 40, color: Colors.textPrimary },
  /** Dish name on the Recipe screen (design 03). */
  recipeTitle: { fontFamily: Fonts.bold, fontSize: 26, lineHeight: 32, color: Colors.textPrimary },
  heading: { fontFamily: Fonts.bold, fontSize: 22, lineHeight: 28, color: Colors.textPrimary },
  subheading: { fontFamily: Fonts.bold, fontSize: 18, lineHeight: 24, color: Colors.textPrimary },
  body: { fontFamily: Fonts.regular, fontSize: 16, lineHeight: 22, color: Colors.textPrimary },
  bodyMedium: { fontFamily: Fonts.medium, fontSize: 16, lineHeight: 22, color: Colors.textPrimary },
  small: { fontFamily: Fonts.regular, fontSize: 14, lineHeight: 20, color: Colors.textPrimary },
  smallMedium: { fontFamily: Fonts.medium, fontSize: 14, lineHeight: 20, color: Colors.textPrimary },
  caption: { fontFamily: Fonts.medium, fontSize: 13, lineHeight: 16, color: Colors.textPrimary },
  button: { fontFamily: Fonts.bold, fontSize: 17, lineHeight: 22 },
} as const satisfies Record<string, TextStyle>;
