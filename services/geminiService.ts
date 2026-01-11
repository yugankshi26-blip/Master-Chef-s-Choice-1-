
import { GoogleGenAI, Type } from "@google/genai";
import { Recipe, HealthGoal, DietType, MealPlan } from "../types";

const ai = new GoogleGenAI({ apiKey: "AIzaSyDNlurZmoqMJ_JLYT8ilud4FdIyKXTA6M8" });

const RECIPE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    name: { type: Type.STRING, description: "Name of the Indian dish" },
    description: { type: Type.STRING, description: "Simple, beginner-friendly description" },
    baseServings: { type: Type.NUMBER, description: "Standard number of servings" },
    prepTime: { type: Type.NUMBER, description: "Prep time in minutes" },
    cookTime: { type: Type.NUMBER, description: "Cooking time in minutes" },
    cuisineType: { type: Type.STRING, description: "Region of India" },
    isVeg: { type: Type.BOOLEAN, description: "True if vegetarian" },
    bestTimeToEat: { type: Type.STRING, description: "Recommended time for this health goal" },
    goalAdjustmentNote: { type: Type.STRING, description: "Short note explaining how this recipe was adjusted for the health goal" },
    nutrition: {
      type: Type.OBJECT,
      properties: {
        calories: { type: Type.NUMBER, description: "Calories per serving" },
        protein: { type: Type.NUMBER, description: "Grams of protein per serving" },
        carbs: { type: Type.NUMBER, description: "Grams of carbs per serving" },
        fat: { type: Type.NUMBER, description: "Grams of fat per serving" },
        fiber: { type: Type.NUMBER, description: "Grams of fiber per serving" }
      },
      required: ["calories", "protein", "carbs", "fat", "fiber"]
    },
    ingredients: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          item: { type: Type.STRING },
          amount: { type: Type.NUMBER },
          unit: { type: Type.STRING },
          notes: { type: Type.STRING },
          emoji: { type: Type.STRING }
        },
        required: ["item", "amount", "unit", "emoji"]
      }
    },
    steps: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING },
          instruction: { type: Type.STRING },
          durationMinutes: { type: Type.NUMBER, nullable: true },
          isCookStep: { type: Type.BOOLEAN }
        },
        required: ["id", "instruction", "isCookStep"]
      }
    }
  },
  required: ["name", "description", "baseServings", "ingredients", "steps", "prepTime", "cookTime", "cuisineType", "isVeg", "nutrition", "goalAdjustmentNote"]
};

const MEAL_PLAN_SCHEMA = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      day: { type: Type.STRING, description: "Day of the week (e.g. Monday)" },
      breakfast: { type: Type.STRING, description: "Dish name for breakfast" },
      lunch: { type: Type.STRING, description: "Dish name for lunch" },
      dinner: { type: Type.STRING, description: "Dish name for dinner" },
      totalCalories: { type: Type.NUMBER, description: "Sum of calories for the three meals" },
      totalProtein: { type: Type.NUMBER, description: "Sum of protein in grams for the three meals" }
    },
    required: ["day", "breakfast", "lunch", "dinner", "totalCalories", "totalProtein"]
  }
};

export async function fetchIndianRecipe(
  dishName: string, 
  pantryItems: string[] = [], 
  dietPreference: DietType = 'veg',
  goal: HealthGoal = 'none'
): Promise<Recipe> {
  const pantryContext = pantryItems.length > 0 ? `Use these pantry items if possible: ${pantryItems.join(", ")}.` : "";
  const goalContext = goal !== 'none' ? `MANDATORY: The user's goal is ${goal.replace('_', ' ')}. Modify the traditional recipe significantly to fit this goal. For weight_loss, prioritize high fiber and low oil. For weight_gain, maximize healthy fats and calorie density. For gym, maximize lean protein and complex carbs.` : "Provide the standard authentic version of the recipe.";
  const dietContext = dietPreference === 'veg' ? "Strictly Vegetarian." : "Non-Vegetarian allowed.";

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Generate a health-optimized Indian recipe for: "${dishName}".
    ${dietContext}
    ${goalContext}
    ${pantryContext}
    Guidelines: Ensure the goalAdjustmentNote specifically explains the healthy substitutions made.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: RECIPE_SCHEMA,
    },
  });

  const jsonStr = response.text;
  if (!jsonStr) throw new Error("No response from AI.");
  
  try {
    const data = JSON.parse(jsonStr);
    return { ...data, healthGoal: goal } as Recipe;
  } catch (err) {
    throw new Error("Failed to parse recipe data.");
  }
}

export async function fetchWeeklyMealPlan(
  dishPool: string[],
  dietPreference: DietType,
  goal: HealthGoal
): Promise<MealPlan> {
  const goalText = goal === 'none' ? "Balanced maintenance" : goal.replace('_', ' ');
  const prompt = `Generate a 7-day Indian meal plan (Mon-Sun).
  Available Dishes (ONLY use these): ${dishPool.join(", ")}.
  Diet: ${dietPreference === 'veg' ? 'Strictly Vegetarian' : 'Non-Vegetarian allowed'}.
  Goal: ${goalText}.
  
  Rules:
  1. Pick Breakfast, Lunch, and Dinner for each day.
  2. DO NOT repeat the same dish on consecutive days.
  3. Ensure daily totals for calories and protein reflect the goal:
     - weight_loss: ~1200-1500 kcal total per day.
     - weight_gain: ~2500-3000 kcal total per day.
     - gym: ~1800-2200 kcal, prioritize high protein (100g+).
     - none: Balanced ~2000 kcal.
  4. Return the response as a JSON array of 7 objects.`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: MEAL_PLAN_SCHEMA,
    },
  });

  const jsonStr = response.text;
  if (!jsonStr) throw new Error("Failed to generate meal plan.");
  return JSON.parse(jsonStr);
}

export async function generateDishImage(dishName: string): Promise<string> {
  const basePrompt = `High-quality, realistic food photography of authentic Indian ${dishName}. Beautiful plating, traditional tableware, natural lighting.`;
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: { parts: [{ text: basePrompt }] },
    config: { imageConfig: { aspectRatio: "16:9" } },
  });
  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) return `data:image/png;base64,${part.inlineData.data}`;
  }
  return `https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&q=80&w=1200`;
}

export async function suggestRecipeFromPantry(pantryItems: string[], dietPreference: DietType): Promise<string> {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Suggest ONE Indian dish name using these ingredients: ${pantryItems.join(", ")}. Only return the name.`,
  });
  return response.text?.trim() || "Dal Tadka";
}
