import React, { useState } from 'react';
import { RECIPES } from '../data';
import { Recipe } from '../types';
import { ChevronRight, Clock, Award, Hammer, BookOpen, Scaling, CheckSquare, Sparkles } from 'lucide-react';

export default function RecipeSection() {
  const [selectedRecipeId, setSelectedRecipeId] = useState<string>(RECIPES[0].id);
  const [targetYield, setTargetYield] = useState<number>(8); // default count for dosa/idli
  const [checkedSteps, setCheckedSteps] = useState<Record<string, boolean>>({});

  const currentRecipe = RECIPES.find(r => r.id === selectedRecipeId) || RECIPES[0];

  // Handler when switching recipes - resets portions to defaults
  const handleRecipeSelect = (id: string) => {
    setSelectedRecipeId(id);
    const r = RECIPES.find(recipe => recipe.id === id);
    if (r) {
      setTargetYield(r.baseYield);
    }
    setCheckedSteps({}); // Reset cooking progress
  };

  // Adjust yield
  const adjustYield = (delta: number) => {
    setTargetYield(prev => Math.max(1, Math.min(40, prev + delta)));
  };

  // Scale batter required (roughly 50g-60g per dosa/idli/vada/appam on average)
  const getRequiredBatterWeightGrams = (recipe: Recipe, count: number) => {
    const baseWeight = 500; // base yield is calibrated for 500g packages in general
    const factor = count / recipe.baseYield;
    return Math.round(baseWeight * factor);
  };

  const toggleStep = (stepIndex: number) => {
    const key = `${selectedRecipeId}-${stepIndex}`;
    setCheckedSteps(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="space-y-8">
      {/* Introduction */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-block px-3 py-1 bg-vibrant-light text-vibrant-primary text-xs font-bold rounded-md uppercase tracking-widest">
          Culinary Masterclass
        </div>
        <h2 className="font-serif text-4xl font-normal tracking-tight text-vibrant-dark">
          Grandma's Kitchen Masterclass
        </h2>
        <p className="text-sm text-vibrant-sage leading-relaxed">
          Nostalgic South Indian recipes adapted with modern-day portion control. Select a recipe, scale your custom portions, and learn the age-old family secrets.
        </p>
      </div>

      {/* Recipe Selection Tabs */}
      <div className="flex flex-wrap gap-2 justify-center border-b border-vibrant-border pb-5">
        {RECIPES.map((recipe) => {
          const isSelected = recipe.id === selectedRecipeId;
          return (
            <button
              key={recipe.id}
              onClick={() => handleRecipeSelect(recipe.id)}
              className={`px-5 py-2.5 rounded-full font-sans text-xs font-bold uppercase tracking-wider transition-all duration-200 border cursor-pointer ${
                isSelected
                  ? 'bg-vibrant-primary text-white border-vibrant-primary shadow-md scale-[1.02]'
                  : 'bg-white text-vibrant-sage border-vibrant-border hover:bg-vibrant-light/40 hover:text-vibrant-dark'
              }`}
            >
              <span>{recipe.name}</span>
            </button>
          );
        })}
      </div>

      {/* Main Active Recipe Container */}
      <div className="bg-white rounded-[32px] border border-vibrant-border overflow-hidden shadow-xs">
        <div className="grid grid-cols-1 lg:grid-cols-12 md:divide-x md:divide-vibrant-border">
          
          {/* Left Column: Nostalgia and Portion Scaler */}
          <div className="p-6 sm:p-8 lg:col-span-5 bg-vibrant-bg/40 space-y-6">
            
            {/* Header with Telugu subtitle */}
            <div>
              <span className="font-mono text-[9px] tracking-widest text-vibrant-sage font-bold uppercase block mb-1">
                Active Selection
              </span>
              <h3 className="font-serif text-2xl font-normal text-vibrant-dark tracking-tight leading-tight">
                {currentRecipe.name}
              </h3>
              <p className="font-mono text-xs text-vibrant-primary font-bold mt-1">
                {currentRecipe.teluguName}
              </p>
            </div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-3 gap-3 font-mono text-xs py-1 border-y border-vibrant-border bg-white/70 rounded-xl p-3">
              <div className="text-center space-y-0.5">
                <span className="text-[10px] text-vibrant-sage uppercase block font-sans font-semibold">Prep</span>
                <span className="font-bold text-vibrant-dark flex items-center justify-center gap-1">
                  <Clock className="h-3 w-3 text-vibrant-accent" />
                  {currentRecipe.prepTime}
                </span>
              </div>
              <div className="text-center space-y-0.5 border-x border-vibrant-border">
                <span className="text-[10px] text-vibrant-sage uppercase block font-sans font-semibold">Cook</span>
                <span className="font-bold text-vibrant-dark flex items-center justify-center gap-1">
                  <Clock className="h-3 w-3 text-vibrant-accent" />
                  {currentRecipe.cookTime}
                </span>
              </div>
              <div className="text-center space-y-0.5">
                <span className="text-[10px] text-vibrant-sage uppercase block font-sans font-semibold">Level</span>
                <span className="font-bold text-vibrant-dark flex items-center justify-center gap-1">
                  <Award className="h-3 w-3 text-vibrant-accent" />
                  {currentRecipe.difficulty}
                </span>
              </div>
            </div>

            {/* Cookware note */}
            <div className="text-xs bg-vibrant-light/50 text-vibrant-dark border border-vibrant-border p-4 rounded-xl">
              <span className="font-bold uppercase tracking-widest block text-[9px] text-vibrant-primary font-mono">
                RECOMMENDED VESSEL
              </span>
              <p className="mt-1 font-sans leading-relaxed text-vibrant-dark/90 font-medium">
                {currentRecipe.utensilRecommentation}
              </p>
            </div>

            {/* Nostalgic Narratives */}
            <div className="space-y-2">
              <span className="font-mono text-[9px] font-bold text-vibrant-sage tracking-wider uppercase block">
                Nostalgia Note
              </span>
              <p className="font-sans text-xs text-vibrant-dark/80 italic leading-relaxed bg-white/70 p-4 rounded-xl border border-vibrant-border/50">
                "{currentRecipe.nostalgicStory}"
              </p>
            </div>

            {/* Interactive Portion Scaler Tool (Gen Z/Millennial balanced core) */}
            <div className="bg-vibrant-primary text-white rounded-2xl p-5 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-white/20 pb-2.5">
                <span className="font-sans text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 text-vibrant-light">
                  <Scaling className="h-3.5 w-3.5" />
                  Portion Scaler Engine
                </span>
                <span className="font-mono text-[9px] bg-white/15 px-2 py-0.5 rounded-md uppercase text-white font-bold tracking-widest">
                  Live Update
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-xs font-bold font-sans text-vibrant-light/95 leading-relaxed max-w-[180px]">
                  How many <span className="underline decoration-vibrant-accent decoration-2">{currentRecipe.yieldUnit}</span> are you frying?
                </span>
                <div className="flex items-center gap-1.5 bg-white/10 px-2 py-1 rounded-xl">
                  <button
                    onClick={() => adjustYield(-2)}
                    className="w-8 h-8 rounded-lg text-lg font-bold flex items-center justify-center bg-black/20 hover:bg-black/30 transition-colors"
                  >
                    –
                  </button>
                  <span className="w-8 text-center font-mono text-base font-bold">
                    {targetYield}
                  </span>
                  <button
                    onClick={() => adjustYield(2)}
                    className="w-8 h-8 rounded-lg text-lg font-bold flex items-center justify-center bg-black/20 hover:bg-black/30 transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Scaled Material Outputs */}
              <div className="bg-black/15 rounded-xl p-3.5 space-y-2 font-mono text-[11px]">
                <div className="flex justify-between items-center text-vibrant-light">
                  <span>Pasumi Fresh Batter:</span>
                  <span className="font-bold text-white text-xs">
                    {getRequiredBatterWeightGrams(currentRecipe, targetYield)}g
                  </span>
                </div>
                <div className="flex justify-between items-center text-vibrant-light/80">
                  <span>Ideal salt adjustments:</span>
                  <span>None (Perfect)</span>
                </div>
                <div className="flex justify-between items-center text-vibrant-light/80">
                  <span>Water to introduce:</span>
                  <span>{Math.round(targetYield * 3)} ml</span>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Cooking Interactive Checklist */}
          <div className="p-6 sm:p-8 lg:col-span-7 space-y-5">
            <div className="flex items-center justify-between">
              <span className="font-sans text-sm font-bold uppercase tracking-wider text-vibrant-dark flex items-center gap-1.5">
                <CheckSquare className="h-4.5 w-4.5 text-vibrant-accent" />
                Kitchen Walkthrough
              </span>
              <span className="font-mono text-[9px] uppercase tracking-wider text-vibrant-sage font-bold">
                Check off steps to track
              </span>
            </div>

            {/* Checklist items */}
            <div className="space-y-3">
              {currentRecipe.steps.map((step, idx) => {
                const key = `${selectedRecipeId}-${idx}`;
                const isChecked = !!checkedSteps[key];
                return (
                  <div
                    key={idx}
                    onClick={() => toggleStep(idx)}
                    className={`flex gap-3 p-4 rounded-2xl border text-sm cursor-pointer transition-all ${
                      isChecked
                        ? 'bg-vibrant-bg border-vibrant-border/70 line-through text-vibrant-dark/50 opacity-75'
                        : 'bg-white border-vibrant-border/40 text-vibrant-dark hover:bg-vibrant-bg/30'
                    }`}
                  >
                    <div className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-lg border text-[11px] font-bold ${
                      isChecked 
                        ? 'bg-vibrant-accent border-vibrant-accent text-white' 
                        : 'border-vibrant-border text-vibrant-primary bg-vibrant-bg'
                    }`}>
                      {isChecked ? '✓' : step.number}
                    </div>
                    <div className="space-y-1 select-none">
                      <p className="font-sans font-semibold leading-relaxed text-vibrant-dark">{step.instruction}</p>
                      {step.protip && !isChecked && (
                        <p className="font-sans text-xs font-bold text-vibrant-primary flex items-center gap-1 mt-1">
                          <Sparkles className="h-3.5 w-3.5 text-vibrant-accent" />
                          Protip: {step.protip}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Amma's Secret wisdom card */}
            <div className="rounded-2xl border border-vibrant-border bg-[#E1EFE1]/30 p-5 space-y-2">
              <div className="flex items-center gap-1.5 text-vibrant-dark font-sans font-bold text-xs uppercase tracking-wider">
                <Sparkles className="h-4 w-4 text-vibrant-accent" />
                <span>Amma's Culinary Wisdom</span>
              </div>
              <p className="font-sans text-xs text-vibrant-dark leading-relaxed font-semibold">
                "{currentRecipe.ammaSecret}"
              </p>
            </div>
            
          </div>

        </div>
      </div>
    </div>
  );
}
export { RecipeSection };
