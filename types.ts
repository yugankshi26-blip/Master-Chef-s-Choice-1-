
export interface Ingredient {
  item: string;
  amount: number;
  unit: string;
  notes?: string;
  emoji?: string;
}

export interface CookingStep {
  id: string;
  instruction: string;
  durationMinutes: number | null;
  isCookStep: boolean;
}

export interface Nutrition {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
}

export type DietType = 'veg' | 'non-veg';
export type HealthGoal = 'weight_loss' | 'weight_gain' | 'gym' | 'none';

export interface Recipe {
  name: string;
  description: string;
  baseServings: number;
  prepTime: number;
  cookTime: number;
  ingredients: Ingredient[];
  steps: CookingStep[];
  cuisineType: string;
  isVeg: boolean;
  nutrition: Nutrition;
  healthGoal?: HealthGoal;
  bestTimeToEat?: string;
  goalAdjustmentNote?: string;
}

export interface MealPlanDay {
  day: string;
  breakfast: string;
  lunch: string;
  dinner: string;
  totalCalories: number;
  totalProtein: number;
}

export type MealPlan = MealPlanDay[];

export enum AppStatus {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  ERROR = 'ERROR',
  SUCCESS = 'SUCCESS',
  PLANNING = 'PLANNING'
}

export interface PantryItem {
  id: string;
  name: string;
}
