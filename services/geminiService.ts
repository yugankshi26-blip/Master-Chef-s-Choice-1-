
import { Recipe, HealthGoal, DietType, MealPlan, Ingredient, CookingStep } from "../types";

// Comprehensive Local Recipe Database for offline/no-API usage
const LOCAL_RECIPES: Record<string, Recipe> = {
  "paneer tikka": {
    name: "Classic Paneer Tikka",
    description: "Marinated paneer cubes grilled to perfection with bell peppers and onions.",
    baseServings: 4,
    prepTime: 20,
    cookTime: 15,
    cuisineType: "North India",
    isVeg: true,
    bestTimeToEat: "Lunch or Dinner Appetizer",
    goalAdjustmentNote: "Standard authentic recipe. For weight loss, use low-fat curd.",
    nutrition: { calories: 280, protein: 18, carbs: 12, fat: 18, fiber: 3 },
    ingredients: [
      { item: "Paneer", amount: 400, unit: "g", emoji: "🧀" },
      { item: "Greek Yogurt", amount: 1, unit: "cup", emoji: "🥛" },
      { item: "Ginger Garlic Paste", amount: 2, unit: "tsp", emoji: "🧄" },
      { item: "Kashmiri Red Chili Powder", amount: 1, unit: "tsp", emoji: "🌶️" },
      { item: "Bell Peppers", amount: 2, unit: "large", emoji: "🫑" }
    ],
    steps: [
      { id: "1", instruction: "Cut paneer and vegetables into 1-inch cubes.", isCookStep: false, durationMinutes: null },
      { id: "2", instruction: "Mix yogurt, spices, and ginger-garlic paste to create marinade.", isCookStep: false, durationMinutes: null },
      { id: "3", instruction: "Coat paneer and veggies in marinade; rest for 30 minutes.", isCookStep: false, durationMinutes: null },
      { id: "4", instruction: "Skewer the cubes and grill in an oven or tandoor at 220°C for 15 mins.", isCookStep: true, durationMinutes: 15 }
    ]
  },
  "chicken butter masala": {
    name: "Chicken Butter Masala",
    description: "Rich, creamy, and mildly spicy tomato-based chicken curry.",
    baseServings: 4,
    prepTime: 15,
    cookTime: 30,
    cuisineType: "North India",
    isVeg: false,
    bestTimeToEat: "Dinner with Naan",
    goalAdjustmentNote: "Authentic version. For fitness goals, substitute heavy cream with cashew paste.",
    nutrition: { calories: 450, protein: 32, carbs: 15, fat: 28, fiber: 2 },
    ingredients: [
      { item: "Chicken Breast", amount: 500, unit: "g", emoji: "🍗" },
      { item: "Butter", amount: 50, unit: "g", emoji: "🧈" },
      { item: "Tomato Puree", amount: 2, unit: "cups", emoji: "🍅" },
      { item: "Heavy Cream", amount: 0.5, unit: "cup", emoji: "🥛" },
      { item: "Garam Masala", amount: 1, unit: "tsp", emoji: "🧂" }
    ],
    steps: [
      { id: "1", instruction: "Sauté ginger and garlic in butter until fragrant.", isCookStep: true, durationMinutes: 3 },
      { id: "2", instruction: "Add tomato puree and cook until oil separates.", isCookStep: true, durationMinutes: 10 },
      { id: "3", instruction: "Add chicken pieces and simmer until tender.", isCookStep: true, durationMinutes: 15 },
      { id: "4", instruction: "Stir in cream and garam masala before serving.", isCookStep: false, durationMinutes: null }
    ]
  },
  "masala dosa": {
    name: "Masala Dosa",
    description: "Crispy fermented rice pancake stuffed with spiced potato filling.",
    baseServings: 2,
    prepTime: 10,
    cookTime: 20,
    cuisineType: "South India",
    isVeg: true,
    bestTimeToEat: "Breakfast or Brunch",
    goalAdjustmentNote: "Naturally gluten-free. Use minimal oil for weight loss.",
    nutrition: { calories: 350, protein: 8, carbs: 55, fat: 12, fiber: 6 },
    ingredients: [
      { item: "Dosa Batter", amount: 500, unit: "ml", emoji: "🥣" },
      { item: "Potatoes", amount: 3, unit: "medium", emoji: "🥔" },
      { item: "Mustard Seeds", amount: 1, unit: "tsp", emoji: "🔘" },
      { item: "Curry Leaves", amount: 10, unit: "leaves", emoji: "🍃" }
    ],
    steps: [
      { id: "1", instruction: "Boil and mash potatoes.", isCookStep: true, durationMinutes: 10 },
      { id: "2", instruction: "Prepare tempering with mustard seeds and curry leaves.", isCookStep: true, durationMinutes: 2 },
      { id: "3", instruction: "Spread batter on a hot griddle to make a thin crepe.", isCookStep: true, durationMinutes: 3 },
      { id: "4", instruction: "Place potato filling in center and fold.", isCookStep: false, durationMinutes: null }
    ]
  },
  "dal makhani": {
    name: "Dal Makhani",
    description: "Creamy black lentils slow-cooked overnight with butter and spices.",
    baseServings: 4,
    prepTime: 10,
    cookTime: 60,
    cuisineType: "Punjab",
    isVeg: true,
    bestTimeToEat: "Dinner",
    goalAdjustmentNote: "Traditional recipe. For lower calories, reduce butter and use cashew cream.",
    nutrition: { calories: 320, protein: 14, carbs: 28, fat: 18, fiber: 12 },
    ingredients: [
      { item: "Black Urad Dal", amount: 1, unit: "cup", emoji: "🥣" },
      { item: "Kidney Beans", amount: 0.25, unit: "cup", emoji: "🫘" },
      { item: "Butter", amount: 2, unit: "tbsp", emoji: "🧈" },
      { item: "Cream", amount: 2, unit: "tbsp", emoji: "🥛" }
    ],
    steps: [
      { id: "1", instruction: "Soak lentils and beans overnight.", isCookStep: false, durationMinutes: null },
      { id: "2", instruction: "Pressure cook until completely soft.", isCookStep: true, durationMinutes: 45 },
      { id: "3", instruction: "Simmer with spices and butter on low heat.", isCookStep: true, durationMinutes: 15 }
    ]
  },
  "chole bhature": {
    name: "Chole Bhature",
    description: "Spicy chickpea curry served with fried leavened bread.",
    baseServings: 4,
    prepTime: 20,
    cookTime: 40,
    cuisineType: "North India",
    isVeg: true,
    bestTimeToEat: "Weekend Lunch",
    goalAdjustmentNote: "High carb meal. For fitness, pair chole with brown rice or roti instead of bhature.",
    nutrition: { calories: 650, protein: 18, carbs: 85, fat: 28, fiber: 15 },
    ingredients: [
      { item: "Chickpeas", amount: 2, unit: "cups", emoji: "🫘" },
      { item: "Maida (Flour)", amount: 3, unit: "cups", emoji: "🥣" },
      { item: "Tea Bag", amount: 1, unit: "bag", emoji: "🍵" },
      { item: "Anardana", amount: 1, unit: "tsp", emoji: "🍎" }
    ],
    steps: [
      { id: "1", instruction: "Boil chickpeas with tea bag for dark color.", isCookStep: true, durationMinutes: 30 },
      { id: "2", instruction: "Prepare spicy onion-tomato masala base.", isCookStep: true, durationMinutes: 10 },
      { id: "3", instruction: "Fry puffed bhature until golden brown.", isCookStep: true, durationMinutes: 5 }
    ]
  }
};

const FALLBACK_RECIPE: Recipe = {
  name: "Dal Tadka",
  description: "Simple yellow lentils tempered with cumin and garlic.",
  baseServings: 4,
  prepTime: 10,
  cookTime: 20,
  cuisineType: "Anywhere in India",
  isVeg: true,
  bestTimeToEat: "Lunch or Dinner",
  goalAdjustmentNote: "Naturally high in protein and low in fat.",
  nutrition: { calories: 180, protein: 12, carbs: 24, fat: 6, fiber: 8 },
  ingredients: [
    { item: "Toor Dal", amount: 1, unit: "cup", emoji: "🥣" },
    { item: "Ghee", amount: 1, unit: "tbsp", emoji: "🧈" },
    { item: "Cumin Seeds", amount: 1, unit: "tsp", emoji: "🧂" },
    { item: "Garlic", amount: 4, unit: "cloves", emoji: "🧄" }
  ],
  steps: [
    { id: "1", instruction: "Pressure cook dal until soft.", isCookStep: true, durationMinutes: 15 },
    { id: "2", instruction: "Heat ghee and add cumin and garlic.", isCookStep: true, durationMinutes: 2 },
    { id: "3", instruction: "Pour tempering over cooked dal.", isCookStep: false, durationMinutes: null }
  ]
};

export async function fetchIndianRecipe(
  dishName: string, 
  pantryItems: string[] = [], 
  dietPreference: DietType = 'veg',
  goal: HealthGoal = 'none'
): Promise<Recipe> {
  // Artificial delay to simulate "preparing" feel
  await new Promise(resolve => setTimeout(resolve, 600));

  const query = dishName.toLowerCase().trim();
  let recipe = LOCAL_RECIPES[query] || 
               Object.values(LOCAL_RECIPES).find(r => r.name.toLowerCase().includes(query)) || 
               FALLBACK_RECIPE;

  // Local adjustment logic based on fitness goals
  const adjustedRecipe = JSON.parse(JSON.stringify(recipe)); // Deep clone
  if (goal === 'weight_loss') {
    adjustedRecipe.goalAdjustmentNote = "Recommended: Use 50% less oil/ghee and double the vegetables to meet your weight loss goals.";
    adjustedRecipe.nutrition.fat = Math.round(adjustedRecipe.nutrition.fat * 0.6);
    adjustedRecipe.nutrition.calories = Math.round(adjustedRecipe.nutrition.calories * 0.8);
  } else if (goal === 'gym') {
    adjustedRecipe.goalAdjustmentNote = "Recommended: Increase protein portion (e.g., extra paneer/chicken) for muscle recovery.";
    adjustedRecipe.nutrition.protein = Math.round(adjustedRecipe.nutrition.protein * 1.3);
  }

  return { ...adjustedRecipe, healthGoal: goal };
}

export async function fetchWeeklyMealPlan(
  dishPool: string[],
  dietPreference: DietType,
  goal: HealthGoal
): Promise<MealPlan> {
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  const recipeNames = Object.keys(LOCAL_RECIPES);
  
  return days.map((day, idx) => {
    // Simple rotation for meal planning
    const bIdx = (idx) % recipeNames.length;
    const lIdx = (idx + 1) % recipeNames.length;
    const dIdx = (idx + 2) % recipeNames.length;

    return {
      day,
      breakfast: "Poha or Upma",
      lunch: LOCAL_RECIPES[recipeNames[lIdx]].name,
      dinner: LOCAL_RECIPES[recipeNames[dIdx]].name,
      totalCalories: goal === 'weight_loss' ? 1400 : goal === 'weight_gain' ? 2600 : 2000,
      totalProtein: goal === 'gym' ? 110 : 60
    };
  });
}

export async function generateDishImage(dishName: string): Promise<string> {
  const imageMap: Record<string, string> = {
    "paneer tikka": "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&q=80&w=1200",
    "chicken butter masala": "https://images.unsplash.com/photo-1603894527134-f050212886f3?auto=format&fit=crop&q=80&w=1200",
    "masala dosa": "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&q=80&w=1200",
    "dal makhani": "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&q=80&w=1200",
    "chole bhature": "https://images.unsplash.com/photo-1626132646529-500637532537?auto=format&fit=crop&q=80&w=1200",
    "dal tadka": "https://images.unsplash.com/photo-1546833998-877b37c2e5c6?auto=format&fit=crop&q=80&w=1200"
  };

  const query = dishName.toLowerCase().trim();
  for (const key in imageMap) {
    if (query.includes(key)) return imageMap[key];
  }

  return `https://images.unsplash.com/photo-1517244681291-4d045d908868?auto=format&fit=crop&q=80&w=1200`;
}

export async function suggestRecipeFromPantry(pantryItems: string[], dietPreference: DietType): Promise<string> {
  if (pantryItems.length === 0) return "Dal Tadka";
  
  // Basic search: Find a recipe that shares the most ingredients with the pantry
  let bestMatch = "Dal Tadka";
  let maxMatches = 0;

  for (const recipe of Object.values(LOCAL_RECIPES)) {
    if (dietPreference === 'veg' && !recipe.isVeg) continue;
    
    const matchCount = recipe.ingredients.filter(ing => 
      pantryItems.some(p => ing.item.toLowerCase().includes(p.toLowerCase()))
    ).length;

    if (matchCount > maxMatches) {
      maxMatches = matchCount;
      bestMatch = recipe.name;
    }
  }

  return bestMatch;
}
