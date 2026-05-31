import React from 'react';
import { ArrowDown, Flame, ShieldCheck, Heart, Leaf } from 'lucide-react';

interface HeroSectionProps {
  onLearnMoreClick: () => void;
  onExploreQuizClick: () => void;
}

export default function HeroSection({ onLearnMoreClick, onExploreQuizClick }: HeroSectionProps) {
  return (
    <div className="relative overflow-hidden bg-vibrant-primary text-white rounded-[40px] p-8 sm:p-12 lg:p-20 my-6 shadow-xl border border-vibrant-sage/30">
      
      {/* Decorative Traditional Rice Chalk (Kolam) background accent pattern */}
      <div className="absolute inset-0 opacity-10 pointer-events-none mix-blend-overlay">
        <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
          <defs>
            <pattern id="kolam-grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <circle cx="20" cy="20" r="1.5" fill="#ffffff" />
              <path d="M20 0 C20 10, 10 20, 0 20 C10 20, 20 30, 20 40 C20 30, 30 20, 40 20 C30 20, 20 10, 20 0" fill="none" stroke="#ffffff" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#kolam-grid)" />
        </svg>
      </div>

      <div className="relative max-w-4xl mx-auto space-y-8 text-center sm:text-left z-10">
        
        {/* Balanced aesthetic tag */}
        <div className="inline-flex items-center gap-1.5 rounded-full bg-vibrant-bg/15 border border-white/20 px-4 py-1.5 text-xs font-mono tracking-wider text-vibrant-light">
          <Leaf className="h-3.5 w-3.5 text-vibrant-accent" />
          <span>ESTD. 1974 • 12-HOUR NATURAL FERMENTATION</span>
        </div>

        {/* Big Displays Title with Serif Styling */}
        <div className="space-y-4">
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal leading-[1.15] tracking-tight max-w-3xl">
            The Soul of <span className="text-vibrant-accent italic font-serif font-semibold">South India</span>, Fresh for your morning.
          </h1>
          <p className="font-sans text-vibrant-light/90 text-sm sm:text-base lg:text-lg leading-relaxed max-w-2xl">
            Clean-label, zero-preservative batter, ground slowly in wet granite stones just like Grandma did it. No soda, no commercial yeast—just pure bubbling life for fluffy idlis and crispier dosas, naturally.
          </p>
        </div>

        {/* Informational badges - highly visual, simple */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2 max-w-3xl font-mono text-[11px] uppercase tracking-wider">
          
          <div className="flex items-center gap-2.5 bg-white/10 border border-white/15 p-4 rounded-2xl backdrop-blur-xs">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-vibrant-primary">
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 00-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
              </svg>
            </div>
            <div>
              <p className="font-bold text-white leading-none">Cold Stone Grinder</p>
              <p className="text-[9px] text-[#94BA8B] mt-1.5 uppercase tracking-widest">120 RPM slow rotation</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 bg-white/10 border border-white/15 p-4 rounded-2xl backdrop-blur-xs">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-vibrant-primary">
              <Flame className="h-5 w-5 text-vibrant-primary" />
            </div>
            <div>
              <p className="font-bold text-white leading-none">Naturally Risen</p>
              <p className="text-[9px] text-[#94BA8B] mt-1.5 uppercase tracking-widest font-bold">Zero Yeast or Soda</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 bg-white/10 border border-white/15 p-4 rounded-2xl backdrop-blur-xs col-span-2 sm:col-span-1">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-vibrant-primary">
              <ShieldCheck className="h-5 w-5 text-vibrant-primary" />
            </div>
            <div>
              <p className="font-bold text-white leading-none">100% Raw Grains</p>
              <p className="text-[9px] text-[#94BA8B] mt-1.5 uppercase tracking-widest">No Chemical Fillers</p>
            </div>
          </div>

        </div>

        {/* Action Triggers */}
        <div className="flex flex-col sm:flex-row gap-4 pt-4">
          <button
            onClick={onLearnMoreClick}
            className="h-12 px-8 rounded-full font-sans text-xs font-bold bg-white text-vibrant-dark hover:bg-vibrant-bg uppercase tracking-widest transition-all shadow-md flex items-center justify-center gap-2"
          >
            <span>ORDER FRESH BATTER</span>
            <ArrowDown className="h-4 w-4" />
          </button>
          
          <button
            onClick={onExploreQuizClick}
            className="h-12 px-8 rounded-full font-sans text-xs font-bold bg-transparent border-2 border-white/30 hover:border-white text-white uppercase tracking-widest transition-all flex items-center justify-center gap-2"
          >
            <Heart className="h-4 w-4" />
            <span>Fermentation Science Lab</span>
          </button>
        </div>

      </div>
      <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-vibrant-accent rounded-full blur-3xl opacity-30 pointer-events-none" />
    </div>
  );
}
export { HeroSection };
