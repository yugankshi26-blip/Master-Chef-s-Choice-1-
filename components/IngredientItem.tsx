
import React from 'react';
import { Ingredient, PantryItem } from '../types';

interface Props {
  ingredient: Ingredient;
  baseServings: number;
  currentServings: number;
  pantry: PantryItem[];
}

const IngredientItem: React.FC<Props> = ({ ingredient, baseServings, currentServings, pantry }) => {
  const scaledAmount = (ingredient.amount / baseServings) * currentServings;
  
  // Check if ingredient name is in pantry (basic string matching)
  const isAvailable = pantry.some(p => 
    ingredient.item.toLowerCase().includes(p.name.toLowerCase()) || 
    p.name.toLowerCase().includes(ingredient.item.toLowerCase())
  );
  
  // Format nicely - avoid too many decimals
  const displayAmount = scaledAmount % 1 === 0 ? scaledAmount : scaledAmount.toFixed(2);

  return (
    <li className={`flex items-start gap-4 py-3 border-b border-orange-100 last:border-0 group transition-all ${isAvailable ? 'opacity-100' : 'opacity-90 hover:opacity-100'}`}>
      {/* Icon Wrapper */}
      <div className="relative flex-shrink-0">
        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shadow-sm border transition-all ${isAvailable ? 'bg-white border-green-100' : 'bg-slate-50 border-slate-100'}`}>
          {ingredient.emoji || '🥘'}
        </div>
        {/* Availability Dot */}
        <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white shadow-sm transition-colors ${isAvailable ? 'bg-green-500' : 'bg-red-400'}`} />
      </div>

      <div className="flex flex-col flex-1 min-w-0 pt-0.5">
        <div className="flex items-center justify-between gap-2">
          <span className={`font-medium text-base truncate ${isAvailable ? 'text-slate-800' : 'text-slate-600'}`}>
            <span className="font-bold text-orange-600 mr-1">{displayAmount} {ingredient.unit}</span> {ingredient.item}
          </span>
          <div className="flex-shrink-0">
            {isAvailable ? (
              <span className="text-[9px] bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-black uppercase tracking-tighter">Got it</span>
            ) : (
              <span className="text-[9px] bg-red-50 text-red-500 px-2 py-0.5 rounded-full font-black uppercase tracking-tighter">Need it</span>
            )}
          </div>
        </div>
        
        {ingredient.notes && ingredient.notes.trim() !== "" && (
          <div className="mt-1 flex items-start gap-1.5 bg-slate-50/80 p-1.5 rounded-lg border border-slate-100/50">
            <span className="text-orange-400 text-[10px] mt-0.5">●</span>
            <span className="text-[11px] text-slate-500 italic leading-snug">
              {ingredient.notes}
            </span>
          </div>
        )}
      </div>
    </li>
  );
};

export default IngredientItem;
