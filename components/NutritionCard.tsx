
import React from 'react';
import { Nutrition } from '../types';

interface Props {
  nutrition: Nutrition;
}

const NutritionCard: React.FC<Props> = ({ nutrition }) => {
  return (
    <div className="bg-slate-900 text-white p-8 rounded-[2.5rem] shadow-2xl border border-white/10">
      <div className="flex items-center justify-between mb-8">
        <h3 className="text-xl font-black uppercase tracking-widest text-orange-500">Nutrition Stats</h3>
        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest border border-slate-800 px-2 py-1 rounded-lg">Per Serving</span>
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        <div className="col-span-2 p-6 bg-white/5 rounded-3xl border border-white/10 flex items-center justify-between">
          <div>
            <p className="text-[10px] font-black text-slate-500 uppercase mb-1">Total Energy</p>
            <p className="text-3xl font-black">{nutrition.calories} <span className="text-sm font-medium text-slate-400">kcal</span></p>
          </div>
          <span className="text-4xl opacity-20">⚡</span>
        </div>

        <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
          <p className="text-[10px] font-black text-slate-500 uppercase mb-1">Protein</p>
          <p className="text-xl font-bold">{nutrition.protein}g</p>
        </div>
        
        <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
          <p className="text-[10px] font-black text-slate-500 uppercase mb-1">Carbs</p>
          <p className="text-xl font-bold">{nutrition.carbs}g</p>
        </div>

        <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
          <p className="text-[10px] font-black text-slate-500 uppercase mb-1">Healthy Fats</p>
          <p className="text-xl font-bold">{nutrition.fat}g</p>
        </div>

        <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
          <p className="text-[10px] font-black text-slate-500 uppercase mb-1">Dietary Fiber</p>
          <p className="text-xl font-bold">{nutrition.fiber}g</p>
        </div>
      </div>
    </div>
  );
};

export default NutritionCard;
