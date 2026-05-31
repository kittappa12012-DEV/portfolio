import React, { useState, useEffect } from 'react';
import { Thermometer, Flame, Snowflake, AlertCircle, Info, Sparkles, RefreshCw } from 'lucide-react';

export default function FermentationLab() {
  const [temperature, setTemperature] = useState<number>(26); // Default 26 degrees Celsius
  const [isAnimating, setIsAnimating] = useState<boolean>(true);

  // Micro-organism action calculation & state
  const getScienceMetrics = (temp: number) => {
    if (temp < 18) {
      return {
        hours: '14 - 18 hours',
        dominantStrain: 'Lactococcus lactis (Dormant)',
        activityLevel: 'Slightly Dormant',
        color: 'text-vibrant-sage',
        borderColor: 'border-vibrant-border',
        bgColor: 'bg-vibrant-bg/30',
        tasteProfile: 'Extremely Sweet & Sweetish Rice Note (Under-fermented)',
        bubbleSpeed: 'animate-[spin_10s_linear_infinite]',
        bubbleCount: 4,
        jarLevelPct: 45, // minimal rise
        proTip: 'In winter environments, wrap your batter bowl in a cozy wool blanket or keep it inside an unlit oven next to a cup of warm water.'
      };
    } else if (temp >= 18 && temp < 24) {
      return {
        hours: '9 - 13 hours',
        dominantStrain: 'Leuconostoc mesenteroides (CO₂ Generator)',
        activityLevel: 'Moderate & Slow-Rising',
        color: 'text-vibrant-primary',
        borderColor: 'border-vibrant-border',
        bgColor: 'bg-vibrant-light/20',
        tasteProfile: 'Super clean, highly gas-locked, perfect fluffy Idlis with zero sour taste',
        bubbleSpeed: 'animate-[spin_7s_linear_infinite]',
        bubbleCount: 8,
        jarLevelPct: 65, // decent bubble rise
        proTip: 'Perfect for idlis. It produces plenty of carbon dioxide gas without building up high lactic acidity, ensuring puffy white pillows.'
      };
    } else if (temp >= 24 && temp <= 30) {
      return {
        hours: '6 - 8 hours',
        dominantStrain: 'Lactobacillus fermentum & Yeast',
        activityLevel: 'Optimal & Super balanced',
        color: 'text-vibrant-primary',
        borderColor: 'border-vibrant-border',
        bgColor: 'bg-vibrant-light/40',
        tasteProfile: 'The Sweet Spot! Classic milk-acid balance, airy batter, ideal for both Idli & Dosa',
        bubbleSpeed: 'animate-[pulse_1.5s_ease-in-out_infinite]',
        bubbleCount: 16,
        jarLevelPct: 85, // perfect rise
        proTip: 'The absolute gold standard. Leave out overnight for exactly 7 hours. Once fully risen, immediately refrigerate to lock in this balance.'
      };
    } else if (temp > 30 && temp <= 36) {
      return {
        hours: '4 - 5.5 hours',
        dominantStrain: 'Lactobacillus delbrueckii (Lactic Acid Maker)',
        activityLevel: 'Highly Active & Accelerated',
        color: 'text-vibrant-accent',
        borderColor: 'border-vibrant-border',
        bgColor: 'bg-vibrant-bg/50',
        tasteProfile: 'Distinct lactic tang. Makes glorious paper-thin Dosas that crisp up deeply golden',
        bubbleSpeed: 'animate-bounce',
        bubbleCount: 22,
        jarLevelPct: 92, // High rise
        proTip: 'This is the tangy lover’s dream. The high lactic acid content caramelizes instantly on contact with the hot tawa, leading to deep copper Rings.'
      };
    } else {
      return {
        hours: '2.5 - 3 hours (Careful)',
        dominantStrain: 'Fungal Wild Cultures (Acid Overdrive)',
        activityLevel: 'Critically Accelerated',
        color: 'text-vibrant-accent font-bold',
        borderColor: 'border-vibrant-border',
        bgColor: 'bg-vibrant-light/50',
        tasteProfile: 'Highly Tart, pungent yeast note. Flat idlis, but sour dahl-like dosa profiles',
        bubbleSpeed: 'animate-ping',
        bubbleCount: 30,
        jarLevelPct: 98, // overflowing
        proTip: 'Danger of overflowing the jar! Do not leave batter outside for more than 3 hours under this heat, otherwise it will taste vinegary.'
      };
    }
  };

  const metrics = getScienceMetrics(temperature);

  return (
    <div className="rounded-[32px] border border-vibrant-border bg-white p-6 sm:p-8 shadow-sm transition-all duration-300">
      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* Simulator controls and outputs */}
        <div className="flex-1 space-y-6">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-vibrant-light px-3.5 py-1.5 text-xs font-bold text-vibrant-primary font-sans mb-3 select-none">
              <Sparkles className="h-3.5 w-3.5 text-vibrant-accent" />
              <span>Bio-Science Kitchen Assistant</span>
            </div>
            <h2 className="font-serif text-3xl font-normal tracking-tight text-vibrant-dark">
              The Fermentation Science Lab
            </h2>
            <p className="mt-2 text-sm text-vibrant-sage leading-relaxed max-w-xl">
              Authentic South Indian batter isn’t raised with artificial baking powder—it relies on live microbial fermentation. Select your kitchen’s cozy temperature below to see how our wild Lactobacilli behave!
            </p>
          </div>

          {/* Temperature Slider Control */}
          <div className="bg-vibrant-bg/40 p-5 rounded-2xl border border-vibrant-border space-y-3">
            <div className="flex items-center justify-between">
              <label htmlFor="temp-slider" className="text-xs font-bold text-vibrant-primary font-sans uppercase tracking-wider flex items-center gap-2">
                <Thermometer className="h-4.5 w-4.5 text-vibrant-accent" />
                Kitchen Ambient Temperature
              </label>
              <span className="font-mono text-sm font-bold text-vibrant-primary bg-white px-3 py-1 rounded-full border border-vibrant-border shadow-xs">
                {temperature}°C <span className="text-xs text-vibrant-sage font-bold font-sans">({Math.round(temperature * 1.8 + 32)}°F)</span>
              </span>
            </div>

            <div className="relative pt-2">
              <input
                id="temp-slider"
                type="range"
                min="14"
                max="40"
                value={temperature}
                onChange={(e) => setTemperature(parseInt(e.target.value))}
                className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-vibrant-light accent-vibrant-primary focus:outline-none"
              />
              <div className="flex justify-between font-mono text-[9px] text-vibrant-sage font-bold mt-1 px-1">
                <span>14°C (Fridge Code)</span>
                <span>20°C (AC Room)</span>
                <span>27°C (Temperate)</span>
                <span>33°C (Tropical Rain)</span>
                <span>40°C (Summer Peak)</span>
              </div>
            </div>

            {/* Quick Climate Profiles */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2">
              <button
                onClick={() => setTemperature(16)}
                className={`py-2 px-2.5 rounded-full font-sans text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1 border transition-all cursor-pointer ${
                  temperature === 16 
                    ? 'bg-vibrant-primary text-white border-vibrant-primary shadow-xs' 
                    : 'bg-white text-vibrant-sage border-vibrant-border hover:bg-vibrant-light/30 hover:text-vibrant-dark'
                }`}
              >
                <Snowflake className="h-3.5 w-3.5" />
                Ooty Winter
              </button>
              <button
                onClick={() => setTemperature(22)}
                className={`py-2 px-2.5 rounded-full font-sans text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1 border transition-all cursor-pointer ${
                  temperature === 22 
                    ? 'bg-vibrant-primary text-white border-vibrant-primary shadow-xs' 
                    : 'bg-white text-vibrant-sage border-vibrant-border hover:bg-vibrant-light/30 hover:text-vibrant-dark'
                }`}
              >
                <Thermometer className="h-3.5 w-3.5" />
                AC Kitchen
              </button>
              <button
                onClick={() => setTemperature(27)}
                className={`py-2 px-2.5 rounded-full font-sans text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1 border transition-all cursor-pointer ${
                  temperature === 27 
                    ? 'bg-vibrant-primary text-white border-vibrant-primary shadow-xs' 
                    : 'bg-white text-vibrant-sage border-vibrant-border hover:bg-vibrant-light/30 hover:text-vibrant-dark'
                }`}
              >
                <Sparkles className="h-3.5 w-3.5" />
                Bengaluru Perfect
              </button>
              <button
                onClick={() => setTemperature(34)}
                className={`py-2 px-2.5 rounded-full font-sans text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1 border transition-all cursor-pointer ${
                  temperature === 34 
                    ? 'bg-vibrant-primary text-white border-vibrant-primary shadow-xs' 
                    : 'bg-white text-vibrant-sage border-vibrant-border hover:bg-vibrant-light/30 hover:text-vibrant-dark'
                }`}
              >
                <Flame className="h-3.5 w-3.5" />
                Chennai Heat
              </button>
            </div>
          </div>

          {/* Interactive Science Lab Outputs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            <div className={`p-5 rounded-2xl border ${metrics.borderColor} ${metrics.bgColor} transition-colors duration-300`}>
              <p className="font-mono text-[9px] uppercase font-bold tracking-widest text-[#2D5A27] font-semibold">
                REQUIRED FERMENTATION TIME
              </p>
              <p className="font-serif text-2xl font-normal text-vibrant-dark mt-1">
                {metrics.hours}
              </p>
              <p className="text-xs text-vibrant-sage mt-1.5 leading-normal">
                Estimated duration for dry mix to fully expand and carbonize.
              </p>
            </div>

            <div className={`p-5 rounded-2xl border ${metrics.borderColor} ${metrics.bgColor} transition-colors duration-300`}>
              <p className="font-mono text-[9px] uppercase font-bold tracking-widest text-[#2D5A27] font-semibold">
                DOMINANT BACTERIAL CULTURE
              </p>
              <p className="font-serif text-lg font-normal text-vibrant-dark mt-1 leading-snug">
                {metrics.dominantStrain}
              </p>
              <p className="text-xs text-vibrant-sage mt-1.5">
                The microscopic hero that guides your batter’s rising structure.
              </p>
            </div>

            <div className="p-5 rounded-2xl border border-vibrant-border bg-vibrant-bg/25 sm:col-span-2">
              <span className="font-mono text-[9px] uppercase font-bold tracking-widest text-vibrant-primary block">
                FLAVOR & COOKING PROFILE OUTCOME
              </span>
              <p className="font-sans text-sm text-vibrant-dark font-semibold mt-1 leading-relaxed">
                {metrics.tasteProfile}
              </p>
            </div>
          </div>

          {/* Wisdom Protip box */}
          <div className="rounded-2xl bg-vibrant-light/30 border border-vibrant-border p-5 flex gap-3.5 text-sm text-vibrant-dark">
            <Info className="h-5 w-5 text-vibrant-primary shrink-0 mt-0.5" />
            <div>
              <p className="font-bold font-sans">Grandma’s Weather Wisdom</p>
              <p className="text-vibrant-dark/80 text-xs mt-1 leading-relaxed">
                {metrics.proTip}
              </p>
            </div>
          </div>
        </div>

        {/* Dynamic Batter Jar Animation column */}
        <div className="w-full lg:w-80 flex flex-col items-center justify-center bg-vibrant-bg/40 border border-vibrant-border rounded-3xl p-6 min-h-[440px]">
          <span className="font-mono text-[10px] font-bold text-vibrant-primary uppercase tracking-[0.14em] mb-4">
            Live Batter Expansion
          </span>

          {/* Glass Jar container */}
          <div className="relative w-44 h-72 border-4 border-vibrant-primary/40 rounded-3xl bg-white overflow-hidden shadow-md flex flex-col justify-end">
            
            {/* Liquid/Batter mesh */}
            <div 
              style={{ height: `${metrics.jarLevelPct}%` }}
              className="w-full bg-vibrant-bg border-t-4 border-vibrant-accent/50 transition-all duration-700 ease-out relative"
            >
              {/* Animated Yeast/Lactobacillus Bubbles inside batter */}
              {Array.from({ length: metrics.bubbleCount }).map((_, i) => {
                const bubbleSize = Math.max(4, Math.min(10, (i * 3) % 9 + 4));
                const leftPos = (i * 19) % 85 + 5;
                const bottomPos = (i * 13) % 90;
                const animDelay = (i * 0.3) % 4;
                return (
                  <span
                    key={i}
                    style={{
                      width: `${bubbleSize}px`,
                      height: `${bubbleSize}px`,
                      left: `${leftPos}%`,
                      bottom: `${bottomPos}%`,
                      animationDelay: `${animDelay}s`
                    }}
                    className={`absolute rounded-full bg-vibrant-accent/20 border border-vibrant-accent/10 animate-[bounce_3s_infinite_ease-in-out]`}
                  />
                );
              })}

              {/* Surface micro-froth bubbles */}
              <div className="absolute top-[-8px] left-0 right-0 h-4 flex justify-around flex-wrap overflow-hidden">
                {Array.from({ length: 15 }).map((_, idx) => (
                  <div 
                    key={idx} 
                    className="w-3 h-3 rounded-full bg-white border border-vibrant-border/40 animate-ping"
                    style={{ animationDelay: `${idx * 0.25}s`, animationDuration: '4s' }}
                  />
                ))}
              </div>
            </div>

            {/* Measuring ticks - scientific and clean */}
            <div className="absolute inset-y-0 left-2 flex flex-col justify-between py-6 text-[8px] font-mono text-vibrant-primary/60 pointer-events-none">
              <span>— Overflow (100%)</span>
              <span>— Double Risen (75%)</span>
              <span>— Active Yeast (50%)</span>
              <span>— Freshly Ground (25%)</span>
              <span>— Zero Level</span>
            </div>
          </div>

          {/* Quick specs below jar */}
          <div className="text-center mt-5 space-y-1">
            <span className="font-mono text-xs text-vibrant-primary font-bold">
              Batter Level: <span className="font-bold">{metrics.jarLevelPct}% Expansion</span>
            </span>
            <div className="flex items-center justify-center gap-1.5 mt-1">
              <span className={`h-2.5 w-2.5 rounded-full ${temperature > 30 ? 'bg-amber-500 animate-ping' : 'bg-vibrant-accent animate-pulse'}`} />
              <span className="font-sans text-[10px] text-vibrant-primary font-bold uppercase tracking-wider">
                Yeast Activity: {metrics.activityLevel}
              </span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
export { FermentationLab };
