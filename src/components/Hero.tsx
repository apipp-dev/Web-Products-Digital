import React from "react";

interface HeroProps {
  onExplore: () => void;
  onBecomeCreator: () => void;
  dualityBalance?: number;
}

export default function Hero({ onExplore, onBecomeCreator, dualityBalance = 0.5 }: HeroProps) {
  return (
    <section className="relative pt-36 pb-20 md:pt-48 md:pb-32 px-6 max-w-7xl mx-auto flex flex-col justify-center min-h-[90vh] transition-all duration-700">
      
      {/* Soft atmospheric spot background light */}
      <div 
        className="absolute top-1/4 right-[20%] w-96 h-96 bg-[#F3F1EB] rounded-full blur-[150px] pointer-events-none transition-all duration-[800ms]" 
        style={{ opacity: 0.01 + dualityBalance * 0.045 }}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
        
        {/* Left Column: Quiet Luxurious Typography (The Seasons + Lora) */}
        <div className="lg:col-span-6 flex flex-col items-start text-left space-y-8">
          
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1C1C1C]/30 border border-[#1C1C1C]/40 text-[10px] tracking-[0.2em] text-[#7A7A7A] uppercase font-sans font-light">
            <span className="w-1.5 h-1.5 rounded-full bg-[#F3F1EB]/50" />
            æther system
          </div>
          
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-display font-light leading-[1.0] tracking-tight text-[#F3F1EB] lowercase">
            create without noise.
          </h1>
          
          <p className="max-w-md text-base sm:text-lg leading-relaxed font-serif font-light text-[#B8B8B8] italic">
            a luxury ecosystem for cinematic creator assets, custom presets, templates, and digital atmosphere.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4 w-full sm:w-auto">
            <button 
              onClick={onExplore}
              className="px-8 py-3.5 bg-[#F3F1EB] text-[#050505] text-xs uppercase tracking-widest font-semibold rounded-full hover:bg-[#B8B8B8] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 text-center"
            >
              explore marketplace
            </button>
            <button 
              onClick={onBecomeCreator}
              className="px-8 py-3.5 border border-[#1C1C1C] hover:border-[#7A7A7A] hover:bg-[#1C1C1C]/25 text-[#F3F1EB] text-xs uppercase tracking-widest font-medium rounded-full transition-all duration-300 text-center"
            >
              become a creator
            </button>
          </div>

        </div>

        {/* Right Column: High-end Minimal Space Workspace illustration (No controls, purely cinematic) */}
        <div className="lg:col-span-6 flex items-center justify-center relative">
          
          {/* Spatial blur backing card */}
          <div className="w-full max-w-[500px] aspect-[4/3] rounded-3xl overflow-hidden grayscale bg-[#0D0D0D] border border-[#1C1C1C]/50 shadow-[0_30px_70px_rgba(0,0,0,0.8)] relative group">
            
            <img 
              src="https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1000"
              alt="luxurious minimal monochrome creator space"
              className="w-full h-full object-cover brightness-[0.85] contrast-[1.1] transition-all duration-[2000ms] group-hover:scale-105"
            />
            
            {/* Soft ivory atmospheric overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#F3F1EB]/[0.02]" />

            {/* Small subtle branding card overlay */}
            <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-[#7A7A7A]">
              <div className="flex flex-col text-left">
                <span className="text-[9px] uppercase tracking-widest font-sans font-medium text-[#B8B8B8]">æther studio environment</span>
                <span className="text-[8px] font-serif italic text-[#7A7A7A] pt-0.5">soft ambient light configuration</span>
              </div>
              <span className="text-[9.5px] font-mono tracking-widest text-[#B8B8B8]/70">01 // RAW_SPACE</span>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}
