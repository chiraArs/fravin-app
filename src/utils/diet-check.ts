import type { Diet, DietaryGoals, Recipe } from '@/data/types';

export type DietFlag = { kind: 'ok' | 'warning'; label: string };

const OK_LABELS: Record<Diet, string> = {
  Balanced: 'Balanced',
  Vegetarian: 'Vegetarian',
  Vegan: 'Vegan',
  Pescatarian: 'Pescatarian',
  'Low-carb': 'Low-carb',
  'Gluten-free': 'Gluten-free',
  Keto: 'Keto',
  'No sugar': 'No added sugar',
};

const MEAT_FREE_DIETS: Diet[] = ['Vegetarian', 'Vegan', 'Pescatarian'];

function conflictLabel(recipe: Recipe, diet: Diet): string {
  if (MEAT_FREE_DIETS.includes(diet) && recipe.meat) return `Contains: ${recipe.meat}`;
  if (diet === 'Vegan') {
    const animal = recipe.allergens.find((a) => a === 'Dairy' || a === 'Eggs');
    if (animal) return `Contains: ${animal.toLowerCase()}`;
  }
  if (diet === 'Gluten-free' && recipe.allergens.includes('Wheat')) return 'Contains: wheat';
  if (diet === 'No sugar') return 'Contains: sugar';
  return `Not ${diet.toLowerCase()}`;
}

/**
 * Compares a recipe with the user's dietary goals and allergies.
 * Returns green "ok" flags first, then warnings (as in the Recipe design).
 */
export function checkRecipe(recipe: Recipe, goals: DietaryGoals): DietFlag[] {
  const ok: DietFlag[] = [];
  const warnings: DietFlag[] = [];

  for (const diet of goals.diets) {
    if (recipe.diets.includes(diet)) ok.push({ kind: 'ok', label: OK_LABELS[diet] });
    else warnings.push({ kind: 'warning', label: conflictLabel(recipe, diet) });
  }
  for (const allergy of goals.allergies) {
    if (recipe.allergens.includes(allergy)) {
      warnings.push({ kind: 'warning', label: `Contains: ${allergy.toLowerCase()}` });
    }
  }

  const seen = new Set<string>();
  return [...ok, ...warnings].filter((f) => !seen.has(f.label) && seen.add(f.label));
}
