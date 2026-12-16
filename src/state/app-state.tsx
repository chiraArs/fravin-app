import { createContext, useContext, useState, type ReactNode } from 'react';

import { RECIPES } from '@/data/recipes';
import { INITIAL_REVIEWS } from '@/data/reviews';
import type { DietaryGoals, NotificationPrefs, Review } from '@/data/types';
import { CURRENT_USER_ID } from '@/data/users';
import { todayIso } from '@/utils/format';

/** Fake network delay so loading states are visible (no real backend yet). */
const FAKE_DELAY_MS = 1200;
const wait = () => new Promise<void>((resolve) => setTimeout(resolve, FAKE_DELAY_MS));

const INITIAL_REVIEW_IDS = new Set(INITIAL_REVIEWS.map((r) => r.id));

type AppState = {
  savedIds: string[];
  isSaved: (recipeId: string) => boolean;
  saveRecipe: (recipeId: string) => Promise<void>;
  unsaveRecipe: (recipeId: string) => void;

  reviews: Review[];
  reviewsFor: (recipeId: string) => Review[];
  myReviews: Review[];
  addReview: (input: { recipeId: string; rating: number; text: string }) => Promise<void>;
  ratingFor: (recipeId: string) => { rating: number; count: number };

  goals: DietaryGoals;
  saveGoals: (goals: DietaryGoals) => Promise<void>;

  notificationPrefs: NotificationPrefs;
  setNotificationPref: (key: keyof NotificationPrefs, value: boolean) => void;
};

const AppStateContext = createContext<AppState | null>(null);

/** Holds all app data in memory. Everything resets when the app restarts. */
export function AppStateProvider({ children }: { children: ReactNode }) {
  const [savedIds, setSavedIds] = useState<string[]>(RECIPES.map((r) => r.id));
  const [reviews, setReviews] = useState<Review[]>(INITIAL_REVIEWS);
  const [goals, setGoals] = useState<DietaryGoals>({
    diets: ['Vegetarian', 'No sugar'],
    allergies: ['Tree nuts', 'Sesame'],
  });
  const [notificationPrefs, setNotificationPrefs] = useState<NotificationPrefs>({
    push: true,
    updates: false,
    reviewReplies: true,
    newDishes: true,
    communityNews: false,
  });

  const value: AppState = {
    savedIds,
    isSaved: (id) => savedIds.includes(id),
    saveRecipe: async (id) => {
      await wait();
      setSavedIds((ids) => (ids.includes(id) ? ids : [...ids, id]));
    },
    unsaveRecipe: (id) => setSavedIds((ids) => ids.filter((x) => x !== id)),

    reviews,
    reviewsFor: (recipeId) =>
      reviews
        .filter((r) => r.recipeId === recipeId)
        .sort((a, b) => b.date.localeCompare(a.date)),
    myReviews: reviews
      .filter((r) => r.userId === CURRENT_USER_ID)
      .sort((a, b) => b.date.localeCompare(a.date)),
    addReview: async ({ recipeId, rating, text }) => {
      await wait();
      setReviews((list) => [
        {
          id: `u${Date.now()}`,
          recipeId,
          userId: CURRENT_USER_ID,
          rating,
          text: text.trim(),
          date: todayIso(),
        },
        ...list,
      ]);
    },
    ratingFor: (recipeId) => {
      const recipe = RECIPES.find((r) => r.id === recipeId);
      if (!recipe) return { rating: 0, count: 0 };
      // Seed reviews are already part of the seed count; only new ones are added.
      const added = reviews.filter((r) => r.recipeId === recipeId && !INITIAL_REVIEW_IDS.has(r.id));
      const count = recipe.baseRatingCount + added.length;
      const total = recipe.baseRating * recipe.baseRatingCount + added.reduce((s, r) => s + r.rating, 0);
      return { rating: total / count, count };
    },

    goals,
    saveGoals: async (next) => {
      await wait();
      setGoals(next);
    },

    notificationPrefs,
    setNotificationPref: (key, val) => setNotificationPrefs((p) => ({ ...p, [key]: val })),
  };

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export function useAppState(): AppState {
  const ctx = useContext(AppStateContext);
  if (!ctx) throw new Error('useAppState must be used inside <AppStateProvider>');
  return ctx;
}
