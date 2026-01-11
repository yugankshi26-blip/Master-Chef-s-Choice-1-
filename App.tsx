
import React, { useState, useEffect, useRef } from 'react';
import { fetchIndianRecipe, suggestRecipeFromPantry, generateDishImage, fetchWeeklyMealPlan } from './services/geminiService';
import { Recipe, AppStatus, PantryItem, DietType, HealthGoal, MealPlan } from './types';
import Timer from './components/Timer';
import IngredientItem from './components/IngredientItem';
import PantryManager from './components/PantryManager';
import VoiceAssistant from './components/VoiceAssistant';
import NutritionCard from './components/NutritionCard';
import CookingOverlay from './components/CookingOverlay';

const REGIONAL_DISHES = [
  // North India
  { name: 'Chicken Butter Maasala', img: 'https://res.cloudinary.com/dsc2vymmt/image/upload/v1767815107/chicken_butter_masala.jpg_bwtbvl.png', dietType: 'non-veg', region: 'North' },
  { name: 'Paneer Tikka', img: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&q=80&w=600', dietType: 'veg', region: 'North' },
  { name: 'Chole Bhature', img: 'https://res.cloudinary.com/dsc2vymmt/image/upload/v1767801318/chhole_bhature.jpg_oxplvi.png', dietType: 'veg', region: 'North' },
  { name: 'Palak Paneer', img: 'https://res.cloudinary.com/dsc2vymmt/image/upload/v1767801873/palak_paneer.jpg_ufmppo.jpg', dietType: 'veg', region: 'North' },
  { name: 'Rajma Chawal', img: 'https://res.cloudinary.com/dsc2vymmt/image/upload/v1767801874/rajma_chawal.jpg_wassnn.jpg', dietType: 'veg', region: 'North' },
  { name: 'Chole Kulche', img: 'https://res.cloudinary.com/dsc2vymmt/image/upload/v1767812519/73514385_qu3kqu.avif', dietType: 'veg', region: 'North' },
  { name: 'Dal Makhani', img: 'https://res.cloudinary.com/dsc2vymmt/image/upload/v1767812518/Dal-Makhani.jpg_wdgcfu.webp', dietType: 'veg', region: 'North' },
  { name: 'Amritsari Kulcha', img: 'https://res.cloudinary.com/dsc2vymmt/image/upload/v1767812519/amritsari_kulcha.jpg_j1pybx.jpg', dietType: 'veg', region: 'North' },
  { name: 'Paneer Butter Masala', img: 'https://res.cloudinary.com/dsc2vymmt/image/upload/v1767812520/paneer_butter_masala.jpg_jq4sqc.jpg', dietType: 'veg', region: 'North' },
  
  // South India
  { name: 'Masala Dosa', img: 'https://res.cloudinary.com/dsc2vymmt/image/upload/v1767801318/masala_dosa.jpg_stru9g.png', dietType: 'veg', region: 'South' },
  { name: 'Chicken Biriyani', img: 'https://res.cloudinary.com/dsc2vymmt/image/upload/v1767815106/Chicken_biriyani.jpg_vli50s.png', dietType: 'non-veg', region: 'South' },
  { name: 'Idli Sambar', img: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&q=80&w=600', dietType: 'veg', region: 'South' },
  { name: 'Chicken Chetinad', img: 'https://res.cloudinary.com/dsc2vymmt/image/upload/v1767815106/Chicken_chetinad.jpg_pj3net.png', dietType: 'non-veg', region: 'South' },
  { name: 'Mysore Masala Dosa', img: 'https://res.cloudinary.com/dsc2vymmt/image/upload/v1767812519/mysore_masala_dosa.jpg_g2cpym.jpg', dietType: 'veg', region: 'South' },
  { name: 'Uttapam', img: 'https://res.cloudinary.com/dsc2vymmt/image/upload/v1767812518/uttapam.jpg_ujuvdo.jpg', dietType: 'veg', region: 'South' },
  { name: 'Ven Pongal', img: 'https://res.cloudinary.com/dsc2vymmt/image/upload/v1767812517/ven_pongal_d1tncb.jpg', dietType: 'veg', region: 'South' },
  { name: 'Appam with Stew', img: 'https://res.cloudinary.com/dsc2vymmt/image/upload/v1767812518/appam_with_stew_g8eo1p.jpg', dietType: 'veg', region: 'South' },
  { name: 'Kerala Parotta', img: 'https://res.cloudinary.com/dsc2vymmt/image/upload/v1767812517/Kerala_parotta_gfqveq.jpg', dietType: 'veg', region: 'South' },

  // East India
  { name: 'Fish curry', img: 'https://res.cloudinary.com/dsc2vymmt/image/upload/v1767815105/Fish_curry.jpg_gvehad.jpg', dietType: 'non-veg', region: 'East' },
  { name: 'Bengali Chingri Malai', img: 'https://res.cloudinary.com/dsc2vymmt/image/upload/v1767815105/Bengali_chingri_malai.jpg_xycqcl.jpg', dietType: 'non-veg', region: 'East' },
  { name: 'Luchi Alur Dom', img: 'https://res.cloudinary.com/dsc2vymmt/image/upload/v1767802578/Luchi_alur_dum.jpg_h75vrd.jpg', dietType: 'veg', region: 'East' },
  { name: 'Veg Momos', img: 'https://images.unsplash.com/photo-1625220194771-7ebdea0b70b9?auto=format&fit=crop&q=80&w=600', dietType: 'veg', region: 'East' },
  { name: 'Chicken Momo', img: 'https://res.cloudinary.com/dsc2vymmt/image/upload/v1767815106/chicken_momos.jpg_j60hmd.png', dietType: 'non-veg', region: 'East' },
  { name: 'Litti Chokha', img: 'https://res.cloudinary.com/dsc2vymmt/image/upload/v1767812520/litti_chokha.jpg_zscjrs.png', dietType: 'veg', region: 'East' },
  { name: 'Aloo Posto', img: 'https://res.cloudinary.com/dsc2vymmt/image/upload/v1767812517/aloo_posto_otonpx.jpg', dietType: 'veg', region: 'East' },

  // West India
  { name: 'Pav Bhaji', img: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&q=80&w=600', dietType: 'veg', region: 'West' },
  { name: 'Dhokla', img: 'https://res.cloudinary.com/dsc2vymmt/image/upload/v1767802581/Dhokla.jpg_to9f9x.png', dietType: 'veg', region: 'West' },
  { name: 'Goan Prawn Curry', img: 'https://res.cloudinary.com/dsc2vymmt/image/upload/v1767815104/goan_prawn_curry.jpg_uurpvc.avif', dietType: 'non-veg', region: 'West' },
  { name: 'Vada Pav', img: 'https://res.cloudinary.com/dsc2vymmt/image/upload/v1767812517/vada_pav_dgosit.jpg', dietType: 'veg', region: 'West' },
  { name: 'Misal Pav', img: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&q=80&w=600', dietType: 'veg', region: 'West' },
  { name: 'Thepla', img: 'https://res.cloudinary.com/dsc2vymmt/image/upload/v1767812517/thepla_wjcjqb.jpg', dietType: 'veg', region: 'West' },
  { name: 'Puran Poli', img: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&q=80&w=600', dietType: 'veg', region: 'West' },

  // North-East India
  { name: 'Thukpa', img: 'https://res.cloudinary.com/dsc2vymmt/image/upload/v1767812517/thukpa_cyvjqt.jpg', dietType: 'veg', region: 'North-East' },
  { name: 'Ema Datshi', img: 'https://res.cloudinary.com/dsc2vymmt/image/upload/v1767812516/ema_datshi_bbb3f9.jpg', dietType: 'veg', region: 'North-East' },
  { name: 'Bamboo Shoot Curry', img: 'https://res.cloudinary.com/dsc2vymmt/image/upload/v1767812516/bamboo_shoot_curry_pa7d1r.jpg', dietType: 'veg', region: 'North-East' },
  { name: 'Naga Smoked pork', img: 'https://res.cloudinary.com/dsc2vymmt/image/upload/v1767815105/Naga_smoked_pork.jpg_otxg9h.jpg', dietType: 'non-veg', region: 'North-East' },
];

const HEALTH_MENU = [
  { 
    title: '🔥 Weight Loss', 
    items: [
      { name: 'Moong Dal Chilla', goal: 'weight_loss', desc: 'High Protein & Fiber Pancake' },
      { name: 'Vegetable Oats Cheela', goal: 'weight_loss', desc: 'Light & High Fiber Pancake' },
      { name: 'Sprouts Salad', goal: 'weight_loss', desc: 'Protein-Rich Raw Snack' },
      { name: 'Curd Vegetable Bowl', goal: 'weight_loss', desc: 'Refreshing & Low Calorie' },
      { name: 'Vegetable Clear Soup', goal: 'weight_loss', desc: 'Detoxifying Light Broth' },
      { name: 'Ragi Dosa', goal: 'weight_loss', desc: 'Calcium & Fiber Rich' },
      { name: 'Lauki Sabzi', goal: 'weight_loss', desc: 'Extremely Low Calorie Meal' },
      { name: 'Steamed Idli Sambar', goal: 'weight_loss', desc: 'Light & Easy to Digest' },
      { name: 'Paneer Veg Stir Fry', goal: 'weight_loss', desc: 'Low Oil High Protein' }
    ] 
  },
  { 
    title: '💪 Weight Gain', 
    items: [
      { name: 'Paneer Makhani', goal: 'weight_gain', desc: 'High Calorie & Protein' },
      { name: 'Paneer Bhurji with Roti', goal: 'weight_gain', desc: 'Protein-Packed Scramble' },
      { name: 'Peanut Butter Banana Oats', goal: 'weight_gain', desc: 'High Calorie Energy Bowl' },
      { name: 'Chicken Rice Bowl', goal: 'weight_gain', desc: 'Balanced Muscle Building' },
      { name: 'Ghee Rice with Dal', goal: 'weight_gain', desc: 'Energy Dense Comfort Food' },
      { name: 'Banana Almond Milkshake', goal: 'weight_gain', desc: 'Quick Liquid Calories' },
      { name: 'Rajma Rice (Hearty)', goal: 'weight_gain', desc: 'Fiber & Protein Feast' },
      { name: 'Paneer Paratha', goal: 'weight_gain', desc: 'Filling Traditional Meal' },
      { name: 'Dry Fruit Ladoo', goal: 'weight_gain', desc: 'Natural Energy & Fats' }
    ] 
  },
  { 
    title: '🥗 Gym & Fitness', 
    items: [
      { name: 'Soya Chunks Stir-fry', goal: 'gym', desc: 'Perfect Post-Workout' },
      { name: 'Boiled Egg Curry', goal: 'gym', desc: 'Muscle Recovery Meal' },
      { name: 'Grilled Tandoori Chicken', goal: 'gym', desc: 'Pure Lean Protein' },
      { name: 'Egg White Scramble', goal: 'gym', desc: 'Ultimate Post-Workout' },
      { name: 'Dal Khichdi (Protein)', goal: 'gym', desc: 'Recovery & Gut Health' }
    ] 
  }
];

const App: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [recipeImage, setRecipeImage] = useState<string | null>(null);
  const [servings, setServings] = useState<number>(4);
  const [status, setStatus] = useState<AppStatus>(AppStatus.IDLE);
  const [error, setError] = useState<string | null>(null);
  
  const [selectedDiet, setSelectedDiet] = useState<DietType>('veg');
  const [fitnessGoal, setFitnessGoal] = useState<HealthGoal>('none');
  const [mealPlan, setMealPlan] = useState<MealPlan | null>(null);
  
  const [isCookingMode, setIsCookingMode] = useState(false);
  const [activeStepIndex, setActiveStepIndex] = useState(0);

  const initialRender = useRef(true);
  
  const [pantry, setPantry] = useState<PantryItem[]>(() => {
    const saved = localStorage.getItem('masala-pantry');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('masala-pantry', JSON.stringify(pantry));
  }, [pantry]);

  // Re-fetch recipe when fitness goal changes if a recipe is active
  useEffect(() => {
    if (initialRender.current) {
      initialRender.current = false;
      return;
    }
    if (recipe && status === AppStatus.SUCCESS) {
      handleSearch(recipe.name);
    }
  }, [fitnessGoal]);

  const handleSearch = async (query?: string, customGoal?: HealthGoal) => {
    const finalQuery = query || searchQuery;
    if (!finalQuery.trim()) return;

    setStatus(AppStatus.LOADING);
    setError(null);
    setIsCookingMode(false);
    setActiveStepIndex(0);

    try {
      const pantryNames = pantry.map(p => p.name);
      const goalToUse = customGoal || fitnessGoal;
      
      const [result, image] = await Promise.all([
        fetchIndianRecipe(finalQuery, pantryNames, selectedDiet, goalToUse),
        generateDishImage(finalQuery)
      ]);
      
      setRecipe(result);
      setRecipeImage(image);
      setServings(result.baseServings);
      setStatus(AppStatus.SUCCESS);
      setSearchQuery(finalQuery);
      
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err: any) {
      setError(err.message || 'Cooking failed. Try another search.');
      setStatus(AppStatus.ERROR);
    }
  };

  const handleGenerateMealPlan = async () => {
    setStatus(AppStatus.PLANNING);
    setError(null);
    try {
      const masterPool = [
        ...REGIONAL_DISHES.map(d => d.name),
        ...HEALTH_MENU.flatMap(g => g.items.map(i => i.name))
      ];
      const plan = await fetchWeeklyMealPlan(masterPool, selectedDiet, fitnessGoal);
      setMealPlan(plan);
      setStatus(AppStatus.IDLE);
    } catch (err: any) {
      setError(err.message || "Failed to create meal plan.");
      setStatus(AppStatus.ERROR);
    }
  };

  const handlePantrySuggest = async () => {
    setStatus(AppStatus.LOADING);
    try {
      const suggestion = await suggestRecipeFromPantry(pantry.map(p => p.name), selectedDiet);
      await handleSearch(suggestion);
    } catch (err: any) {
      setError("Pantry check failed.");
      setStatus(AppStatus.ERROR);
    }
  };

  const addPantryItem = (name: string) => {
    if (pantry.some(p => p.name.toLowerCase() === name.toLowerCase())) return;
    const newItem: PantryItem = { id: Date.now().toString(), name };
    setPantry([...pantry, newItem]);
  };

  const removePantryItem = (id: string) => {
    setPantry(pantry.filter(p => p.id !== id));
  };

  const clearPantry = () => setPantry([]);

  const filteredDishes = REGIONAL_DISHES.filter(d => d.dietType === selectedDiet);

  const getGoalLabel = (goal: HealthGoal) => {
    switch(goal) {
      case 'weight_loss': return '🔥 Weight Loss Mode';
      case 'weight_gain': return '💪 Weight Gain Mode';
      case 'gym': return '🥗 Gym Meal Mode';
      default: return 'Standard Recipe';
    }
  };

  return (
    <div className={`min-h-screen pb-20 bg-[#fffaf5] transition-all ${isCookingMode ? 'overflow-hidden h-screen' : ''}`}>
      <VoiceAssistant onSearch={handleSearch} onAddIngredient={addPantryItem} recipe={recipe} />

      {isCookingMode && recipe && (
        <CookingOverlay 
          recipe={recipe}
          currentStepIndex={activeStepIndex}
          onNext={() => activeStepIndex < recipe.steps.length - 1 ? setActiveStepIndex(prev => prev + 1) : setIsCookingMode(false)}
          onPrev={() => setActiveStepIndex(prev => Math.max(0, prev - 1))}
          onExit={() => setIsCookingMode(false)}
        />
      )}

      {!isCookingMode && (
        <>
          <header className={`relative transition-all duration-700 overflow-hidden ${recipeImage ? 'h-[40vh]' : 'h-[55vh]'} flex flex-col items-center justify-center`}>
            <div className="absolute inset-0 z-0">
              <img src={recipeImage || "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&q=80&w=1600"} className="w-full h-full object-cover brightness-[0.35] transition-all duration-1000 scale-105" alt="Background" />
            </div>

            <div className="relative z-10 max-w-4xl mx-auto text-center px-4 w-full">
              <h1 className="text-5xl md:text-7xl font-bold mb-4 drop-shadow-2xl text-white text-center">
                {recipe?.name || "Masala Master"}
              </h1>
              
              <div className="flex flex-wrap items-center justify-center gap-4 mb-8">
                <div className="bg-white/10 backdrop-blur-xl rounded-full p-1 border border-white/20 shadow-2xl">
                  <button onClick={() => setSelectedDiet('veg')} className={`px-8 py-3 rounded-full text-xs font-black uppercase transition-all ${selectedDiet === 'veg' ? 'bg-green-600 text-white shadow-lg' : 'text-white hover:bg-white/10'}`}>🟢 Veg Only</button>
                  <button onClick={() => setSelectedDiet('non-veg')} className={`px-8 py-3 rounded-full text-xs font-black uppercase transition-all ${selectedDiet === 'non-veg' ? 'bg-red-600 text-white shadow-lg' : 'text-white hover:bg-white/10'}`}>🔴 Non-Veg</button>
                </div>
                
                <select 
                  value={fitnessGoal}
                  onChange={(e) => setFitnessGoal(e.target.value as HealthGoal)}
                  className="bg-slate-900/60 backdrop-blur-xl text-white border border-white/20 rounded-full px-6 py-3 text-xs font-black uppercase focus:ring-2 focus:ring-orange-500 shadow-2xl outline-none"
                >
                  <option value="none">Choose Fitness Goal</option>
                  <option value="weight_loss">🔥 Weight Loss</option>
                  <option value="weight_gain">💪 Weight Gain</option>
                  <option value="gym">🥗 Gym Meals</option>
                </select>
              </div>
              
              <form onSubmit={(e) => { e.preventDefault(); handleSearch(); }} className="relative max-w-xl mx-auto">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="E.g. Palak Paneer or Weight loss lunch..."
                  className="w-full px-10 py-5 rounded-full text-slate-800 shadow-2xl focus:outline-none focus:ring-4 focus:ring-orange-500/50 transition-all text-xl border-none"
                />
                <button type="submit" disabled={status === AppStatus.LOADING} className="absolute right-2 top-2 bottom-2 px-10 bg-orange-600 hover:bg-orange-700 text-white rounded-full font-black uppercase tracking-widest transition-all">
                  {status === AppStatus.LOADING ? 'Mixing...' : 'Search'}
                </button>
              </form>
            </div>
          </header>

          <main className="max-w-7xl mx-auto -mt-12 px-4 grid grid-cols-1 lg:grid-cols-12 gap-10 relative z-20">
            <aside className="lg:col-span-3 space-y-8">
              <PantryManager pantry={pantry} onAdd={addPantryItem} onRemove={removePantryItem} onClear={clearPantry} onSuggest={handlePantrySuggest} loading={status === AppStatus.LOADING} />
              {recipe && status === AppStatus.SUCCESS && <NutritionCard nutrition={recipe.nutrition} />}
            </aside>

            <div className="lg:col-span-9">
              {(status === AppStatus.IDLE || status === AppStatus.PLANNING || status === AppStatus.ERROR) && (
                <div className="space-y-12 pb-16">
                  {error && (
                    <div className="bg-red-50 border border-red-200 text-red-600 p-8 rounded-[3rem] shadow-xl animate-in slide-in-from-top-4">
                      <div className="flex items-center gap-4">
                        <span className="text-3xl">⚠️</span>
                        <div>
                          <p className="font-black uppercase text-xs tracking-widest text-red-400 mb-1">Kitchen Alert</p>
                          <p className="font-bold text-lg">{error}</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Weekly Meal Planner Section */}
                  <section className="bg-slate-900 rounded-[4rem] p-10 text-white shadow-2xl relative overflow-hidden">
                    <div className="absolute top-0 left-0 p-8 opacity-5 pointer-events-none">
                      <span className="text-[10rem] font-black italic">PLAN</span>
                    </div>
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-12 relative z-10">
                      <div>
                        <h2 className="text-4xl font-black tracking-tight mb-2">Weekly Meal Planner</h2>
                        <p className="text-slate-400 font-medium">Auto-generated schedule based on your goals & diet</p>
                      </div>
                      <button 
                        onClick={handleGenerateMealPlan}
                        disabled={status === AppStatus.PLANNING}
                        className="bg-orange-600 hover:bg-orange-700 text-white px-10 py-5 rounded-full font-black uppercase tracking-widest shadow-xl active:scale-95 transition-all flex items-center gap-3"
                      >
                        {status === AppStatus.PLANNING ? (
                          <>
                            <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                            Calculating...
                          </>
                        ) : (
                          '✨ Generate My Weekly Plan'
                        )}
                      </button>
                    </div>

                    {mealPlan ? (
                      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        {mealPlan.map((dayPlan) => (
                          <div key={dayPlan.day} className="bg-white/5 border border-white/10 rounded-[2.5rem] p-6 hover:bg-white/10 transition-colors">
                            <div className="flex items-center justify-between mb-4 pb-4 border-b border-white/5">
                              <h4 className="text-xl font-black text-orange-500">{dayPlan.day}</h4>
                              <div className="text-right">
                                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Daily Goal</p>
                                <p className="text-sm font-bold">{dayPlan.totalCalories} kcal</p>
                              </div>
                            </div>
                            
                            <div className="space-y-4">
                              <div onClick={() => handleSearch(dayPlan.breakfast)} className="cursor-pointer group">
                                <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1 group-hover:text-orange-400">Breakfast</p>
                                <p className="text-sm font-bold group-hover:text-white transition-colors">{dayPlan.breakfast}</p>
                              </div>
                              <div onClick={() => handleSearch(dayPlan.lunch)} className="cursor-pointer group">
                                <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1 group-hover:text-orange-400">Lunch</p>
                                <p className="text-sm font-bold group-hover:text-white transition-colors">{dayPlan.lunch}</p>
                              </div>
                              <div onClick={() => handleSearch(dayPlan.dinner)} className="cursor-pointer group">
                                <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1 group-hover:text-orange-400">Dinner</p>
                                <p className="text-sm font-bold group-hover:text-white transition-colors">{dayPlan.dinner}</p>
                              </div>
                            </div>

                            <div className="mt-6 pt-4 bg-orange-600/10 rounded-2xl p-3 flex items-center justify-between border border-orange-600/20">
                              <span className="text-[10px] font-black uppercase text-orange-500">Protein Boost</span>
                              <span className="text-sm font-black text-white">{dayPlan.totalProtein}g</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="py-20 text-center border-2 border-dashed border-white/10 rounded-[3rem]">
                        <p className="text-slate-500 text-lg font-medium">Click the button above to create a personalized 7-day Indian meal plan.</p>
                      </div>
                    )}
                  </section>

                  {/* Regional Exploration Section */}
                  <section>
                    <div className="flex items-center justify-between mb-8">
                      <h2 className="text-3xl font-black text-slate-800">Regional Specialties</h2>
                      <div className="bg-orange-100 px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest text-orange-600">Explore India</div>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
                      {filteredDishes.map((dish) => (
                        <button key={dish.name} onClick={() => handleSearch(dish.name)} className="group relative h-48 rounded-[2rem] overflow-hidden shadow-lg transition-all hover:-translate-y-2">
                          <img src={dish.img} alt={dish.name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                          <div className="absolute bottom-4 left-4 right-4">
                            <p className="text-white font-bold text-sm leading-tight mb-1">{dish.name}</p>
                            <span className="text-[9px] text-orange-400 font-black uppercase tracking-widest">{dish.region} India</span>
                          </div>
                          <div className="absolute top-4 right-4 text-xs shadow-sm bg-white/20 backdrop-blur rounded-full px-2 py-1">{dish.dietType === 'veg' ? '🟢' : '🔴'}</div>
                        </button>
                      ))}
                    </div>
                  </section>

                  {/* Health & Fitness Menu */}
                  <section className="bg-white rounded-[4rem] p-12 border border-orange-50 shadow-2xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
                      <span className="text-[12rem] font-black">🏋️</span>
                    </div>
                    <div className="flex flex-col md:flex-row md:items-center gap-6 mb-12">
                      <div className="w-20 h-20 bg-slate-900 rounded-[2rem] flex items-center justify-center text-4xl shadow-xl shadow-slate-200">🏋️</div>
                      <div>
                        <h2 className="text-4xl font-black text-slate-800 tracking-tight">Health & Fitness Recipes</h2>
                        <p className="text-slate-500 font-medium">Smart Indian meals for your body goals</p>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                      {HEALTH_MENU.map((group) => (
                        <div key={group.title} className="space-y-4">
                          <h4 className="text-xs font-black uppercase tracking-[0.2em] text-slate-400 mb-6">{group.title}</h4>
                          <div className="space-y-3">
                            {group.items.map((item) => (
                              <button 
                                key={item.name} 
                                onClick={() => handleSearch(item.name, item.goal as HealthGoal)}
                                className="w-full flex items-start gap-4 p-5 bg-slate-50 rounded-[2rem] border border-slate-100 hover:bg-orange-50 hover:border-orange-200 transition-all text-left group"
                              >
                                <div className="flex-1">
                                  <p className="font-bold text-slate-800 group-hover:text-orange-600 transition-colors">{item.name}</p>
                                  <p className="text-[11px] text-slate-400 font-medium">{item.desc}</p>
                                </div>
                                <span className="text-orange-500 font-black opacity-0 group-hover:opacity-100 transition-all transform group-hover:translate-x-1">→</span>
                              </button>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                </div>
              )}

              {status === AppStatus.LOADING && (
                <div className="bg-white h-[60vh] rounded-[4rem] shadow-2xl text-center flex flex-col items-center justify-center space-y-8 animate-in fade-in zoom-in-95">
                  <div className="relative">
                    <div className="w-24 h-24 border-8 border-orange-100 border-t-orange-600 rounded-full animate-spin"></div>
                    <div className="absolute inset-0 flex items-center justify-center text-3xl">👨‍🍳</div>
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-2xl font-black text-slate-800">Perfecting the Recipe</h4>
                    <p className="text-slate-400 font-medium italic animate-pulse">Adjusting for your {fitnessGoal.replace('_', ' ')} goal...</p>
                  </div>
                </div>
              )}

              {status === AppStatus.SUCCESS && recipe && (
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
                  <div className="md:col-span-5 space-y-8">
                    <div className="bg-white p-10 rounded-[3rem] shadow-2xl border border-orange-50">
                      <div className="flex items-center justify-between mb-8">
                        <h2 className="text-3xl font-black text-slate-800">Dish Profile</h2>
                        <span className="px-4 py-1 bg-slate-100 rounded-full text-[10px] font-black uppercase tracking-widest text-slate-500">{recipe.cuisineType}</span>
                      </div>
                      
                      {fitnessGoal !== 'none' && (
                        <div className="mb-8 p-6 bg-orange-600 rounded-[2.5rem] text-white shadow-xl shadow-orange-100">
                          <p className="text-[10px] font-black uppercase tracking-[0.2em] mb-2 text-white/60">Goal Alignment</p>
                          <p className="text-lg font-black mb-2">{getGoalLabel(fitnessGoal)}</p>
                          {recipe.goalAdjustmentNote && (
                            <p className="text-xs text-orange-50/80 italic leading-relaxed">
                              "{recipe.goalAdjustmentNote}"
                            </p>
                          )}
                        </div>
                      )}

                      <div className="flex items-center gap-4 mb-8 p-5 bg-slate-50 rounded-[2rem]">
                        <span className="text-3xl">{recipe.isVeg ? '🟢' : '🔴'}</span>
                        <div>
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Dietary Type</p>
                          <p className="font-bold text-slate-800 text-lg">{recipe.isVeg ? 'Strictly Veg' : 'Non-Vegetarian'}</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4 mb-8">
                        <div className="p-5 bg-orange-50/50 rounded-3xl border border-orange-100 text-center">
                          <p className="text-[10px] font-black text-orange-400 uppercase mb-2">Preparation</p>
                          <p className="font-black text-slate-800 text-xl">{recipe.prepTime} <span className="text-xs">min</span></p>
                        </div>
                        <div className="p-5 bg-orange-50/50 rounded-3xl border border-orange-100 text-center">
                          <p className="text-[10px] font-black text-orange-400 uppercase mb-2">Cooking</p>
                          <p className="font-black text-slate-800 text-xl">{recipe.cookTime} <span className="text-xs">min</span></p>
                        </div>
                      </div>

                      {recipe.bestTimeToEat && (
                        <div className="mb-8 p-5 bg-indigo-50 rounded-[2rem] border border-indigo-100 flex items-center gap-4">
                          <span className="text-2xl">🕒</span>
                          <div>
                            <p className="text-[10px] font-black text-indigo-400 uppercase">Pro Tip: Best Time</p>
                            <p className="font-bold text-indigo-900">{recipe.bestTimeToEat}</p>
                          </div>
                        </div>
                      )}

                      <div className="flex items-center justify-between p-6 bg-slate-900 rounded-[2.5rem] text-white shadow-xl mb-8">
                        <span className="text-xs font-black uppercase tracking-widest text-slate-500">Servings</span>
                        <div className="flex items-center gap-6">
                          <button onClick={() => setServings(s => Math.max(1, s - 1))} className="text-2xl font-bold text-orange-500 hover:text-orange-400 transition-colors active:scale-90">−</button>
                          <span className="text-2xl font-black w-8 text-center">{servings}</span>
                          <button onClick={() => setServings(s => s + 1)} className="text-2xl font-bold text-orange-500 hover:text-orange-400 transition-colors active:scale-90">+</button>
                        </div>
                      </div>

                      <button onClick={() => setIsCookingMode(true)} className="w-full bg-orange-600 text-white py-6 rounded-[2.5rem] font-black text-xl shadow-2xl shadow-orange-100 hover:bg-orange-700 active:scale-95 transition-all flex items-center justify-center gap-4">
                        Start Cooking Mode 👨‍🍳
                      </button>
                    </div>

                    <div className="bg-white p-10 rounded-[3rem] shadow-2xl border border-orange-50">
                      <div className="flex items-center justify-between mb-8">
                        <h3 className="text-2xl font-black text-slate-800">Ingredients</h3>
                        <div className="px-3 py-1 bg-green-50 text-green-600 rounded-full text-[9px] font-black uppercase tracking-widest">Macro-Aligned</div>
                      </div>
                      <ul className="space-y-1">
                        {recipe.ingredients.map((ing, idx) => (
                          <IngredientItem key={idx} ingredient={ing} baseServings={recipe.baseServings} currentServings={servings} pantry={pantry} />
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="md:col-span-7">
                    <div className="bg-white p-12 rounded-[3.5rem] shadow-2xl border border-orange-50 relative overflow-hidden">
                      <div className="absolute top-0 right-0 p-12 pointer-events-none opacity-5">
                        <span className="text-[15rem] font-black">🍲</span>
                      </div>
                      <h3 className="text-4xl font-black text-slate-800 mb-12 flex items-center gap-4">
                        Method <span className="h-1 w-16 bg-orange-600 rounded-full"></span>
                      </h3>
                      <div className="space-y-12">
                        {recipe.steps.map((step, index) => (
                          <div key={step.id} className="relative pl-20">
                            <div className="absolute left-0 top-0 w-14 h-14 bg-slate-900 text-white rounded-[1.5rem] flex items-center justify-center font-black text-2xl shadow-xl transform -rotate-3 transition-transform hover:rotate-0">
                              {index + 1}
                            </div>
                            <div className="space-y-6">
                              <p className="text-slate-800 text-2xl font-medium leading-[1.6] tracking-tight">{step.instruction}</p>
                              {step.durationMinutes && <Timer minutes={step.durationMinutes} label={`Step ${index + 1}`} />}
                            </div>
                            {index !== recipe.steps.length - 1 && <div className="absolute left-7 top-20 bottom-[-3rem] w-0.5 bg-slate-100" />}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </main>
        </>
      )}
    </div>
  );
};

export default App;
