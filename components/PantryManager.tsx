
import React, { useState } from 'react';
import { PantryItem } from '../types';

interface Props {
  pantry: PantryItem[];
  onAdd: (name: string) => void;
  onRemove: (id: string) => void;
  onClear: () => void;
  onSuggest: () => void;
  loading: boolean;
}

const PantryManager: React.FC<Props> = ({ pantry, onAdd, onRemove, onClear, onSuggest, loading }) => {
  const [inputValue, setInputValue] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim()) {
      onAdd(inputValue.trim());
      setInputValue('');
    }
  };

  return (
    <div className="bg-white p-6 rounded-3xl shadow-xl border border-orange-50 w-full">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
          <span className="p-1 bg-amber-500 rounded text-white text-xs">🥘</span> My Pantry
        </h3>
        {pantry.length > 0 && (
          <button 
            onClick={onClear}
            className="text-xs font-bold text-slate-400 hover:text-red-500 transition-colors uppercase tracking-widest"
          >
            Clear All
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit} className="mb-6 flex gap-2">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Add e.g. Paneer, Cumin, Tomato..."
          className="flex-1 px-4 py-2 bg-slate-50 rounded-xl text-sm border border-slate-100 focus:outline-none focus:ring-2 focus:ring-orange-200 transition-all"
        />
        <button
          type="submit"
          className="bg-slate-800 text-white px-4 py-2 rounded-xl text-sm font-bold hover:bg-slate-900 transition-colors"
        >
          Add
        </button>
      </form>

      {pantry.length === 0 ? (
        <div className="text-center py-6 border-2 border-dashed border-slate-100 rounded-2xl">
          <p className="text-slate-400 text-sm italic">Pantry is empty. Add ingredients you have at home!</p>
        </div>
      ) : (
        <div className="flex flex-wrap gap-2 mb-6 max-h-48 overflow-y-auto p-1">
          {pantry.map((item) => (
            <span 
              key={item.id}
              className="bg-orange-50 text-orange-700 px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-2 border border-orange-100 group"
            >
              {item.name}
              <button 
                onClick={() => onRemove(item.id)}
                className="text-orange-300 hover:text-orange-600 transition-colors font-black"
              >
                ×
              </button>
            </span>
          ))}
        </div>
      )}

      {pantry.length > 0 && (
        <button
          onClick={onSuggest}
          disabled={loading}
          className="w-full bg-orange-600 text-white py-3 rounded-2xl font-bold text-sm hover:bg-orange-700 transition-all shadow-lg shadow-orange-200 disabled:opacity-50 flex items-center justify-center gap-2"
        >
          {loading ? (
            <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
          ) : (
            '✨ Suggest Recipe Based on Pantry'
          )}
        </button>
      )}
    </div>
  );
};

export default PantryManager;
