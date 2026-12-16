import type { ImageSourcePropType } from 'react-native';

export const DIETS = [
  'Balanced',
  'Vegetarian',
  'Vegan',
  'Pescatarian',
  'Low-carb',
  'Gluten-free',
  'Keto',
  'No sugar',
] as const;
export type Diet = (typeof DIETS)[number];

export const ALLERGIES = [
  'Dairy',
  'Eggs',
  'Peanuts',
  'Tree nuts',
  'Sesame',
  'Wheat',
  'Soy',
  'Fish',
  'Shellfish',
  'Molluscs',
  'Sulphites',
  'Celery',
] as const;
export type Allergy = (typeof ALLERGIES)[number];

export type User = {
  id: string;
  name: string;
  handle?: string;
  /** Background colour of the generated avatar, always a palette colour. */
  avatarColor: 'brandPrimary' | 'olive' | 'saffron';
  /** Portrait from the Figma designs (local require()); people without one get their initial. */
  avatar?: number;
  /** Larger, sharper portrait for the Profile header (design 11). */
  avatarLarge?: number;
};

export type Recipe = {
  id: string;
  name: string;
  authorId: string;
  minutes: number;
  kcal: number;
  serves: number;
  /** Seed rating shown before user reviews are added. */
  baseRating: number;
  baseRatingCount: number;
  image: ImageSourcePropType;
  /** Small green tags on recipe cards (as in the designs). */
  cardTags: string[];
  /** Diets this dish fits. */
  diets: Diet[];
  /** Allergens this dish contains. */
  allergens: Allergy[];
  /** Main meat or fish, used for "Contains: …" warnings. */
  meat?: string;
  ingredients: string[];
  steps: string[];
};

export type Review = {
  id: string;
  recipeId: string;
  userId: string;
  rating: number;
  text: string;
  /** ISO date, e.g. 2026-12-01 */
  date: string;
};

export type DietaryGoals = {
  diets: Diet[];
  allergies: Allergy[];
};

export type NotificationPrefs = {
  push: boolean;
  updates: boolean;
  reviewReplies: boolean;
  newDishes: boolean;
  communityNews: boolean;
};
