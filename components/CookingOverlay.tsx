
import React from 'react';
import { Recipe } from '../types';
import Timer from './Timer';

interface Props {
  recipe: Recipe;
  currentStepIndex: number;
  onNext: () => void;
  onPrev: () => void;
  onExit: () => void;
}

const CookingOverlay: React.FC<Props> = ({ recipe, currentStepIndex, onNext, onPrev, onExit }) => {
  const currentStep = recipe.steps[currentStepIndex];
  const progress = ((currentStepIndex + 1) / recipe.steps.length) * 100;

  return (
    <div className="fixed inset-0 z-[60] bg-white flex flex-col animate-in fade-in duration-300">
      {/* Header */}
      <header className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50">
        <div className="flex flex-col">
          <h2 className="text-xl font-black text-slate-800">{recipe.name}</h2>
          <p className="text-xs font-bold text-orange-600 uppercase tracking-widest">
            Step {currentStepIndex + 1} of {recipe.steps.length}
          </p>
        </div>
        <button 
          onClick={onExit}
          className="p-3 bg-white border border-slate-200 rounded-2xl shadow-sm hover:bg-slate-100 transition-all font-bold text-slate-500 flex items-center gap-2"
        >
          <span>Exit Mode</span>
          <span className="text-lg">✕</span>
        </button>
      </header>

      {/* Progress Bar */}
      <div className="w-full h-1.5 bg-slate-100">
        <div 
          className="h-full bg-orange-600 transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col items-center justify-center p-8 md:p-20 text-center">
        <div className="max-w-4xl w-full space-y-12">
          {/* Large Instruction Text */}
          <div className="animate-in slide-in-from-bottom-8 duration-500">
            <h1 className="text-3xl md:text-5xl font-medium leading-tight text-slate-800 tracking-tight">
              {currentStep.instruction}
            </h1>
          </div>

          {/* Timer Integration */}
          {currentStep.durationMinutes && currentStep.durationMinutes > 0 && (
            <div className="flex justify-center animate-in zoom-in-95 delay-200 duration-500">
              <div className="scale-125 md:scale-150">
                <Timer minutes={currentStep.durationMinutes} label="Active Cooking" />
              </div>
            </div>
          )}

          {/* Cooking Indicator */}
          {currentStep.isCookStep && (
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-50 text-orange-600 rounded-full text-sm font-black uppercase tracking-widest border border-orange-100">
              <span className="animate-pulse">🔥</span> Active Cooking Step
            </div>
          )}
        </div>
      </main>

      {/* Controls */}
      <footer className="p-8 border-t border-slate-100 bg-slate-50 grid grid-cols-2 gap-4">
        <button
          onClick={onPrev}
          disabled={currentStepIndex === 0}
          className="py-6 bg-white border border-slate-200 rounded-[2rem] font-black text-slate-800 shadow-sm hover:shadow-md active:scale-95 disabled:opacity-30 disabled:pointer-events-none transition-all text-lg"
        >
          ← Previous
        </button>
        <button
          onClick={onNext}
          className="py-6 bg-orange-600 text-white rounded-[2rem] font-black shadow-xl shadow-orange-200 hover:bg-orange-700 active:scale-95 transition-all text-lg"
        >
          {currentStepIndex === recipe.steps.length - 1 ? 'Finish Cooking 🥘' : 'Next Step →'}
        </button>
      </footer>
    </div>
  );
};

export default CookingOverlay;
