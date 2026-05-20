import React, { useState } from "react";
import { Play, Pause } from "lucide-react";
import { GENERAL_REELS } from "../data";

export default function EliaSocialContent() {
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const currentReel = GENERAL_REELS[activeIdx] || {
    title: "ii. symmetry of the abyss",
    src: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=600&sat=-100",
    desc: "A rhythmic visual analysis of modern concrete geometries under drifting cloud light."
  };

  return (
    <section className="py-24 px-6 max-w-7xl mx-auto">
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        
        {/* Left Side: Editorial notes (The Seasons + Lora) */}
        <div className="lg:col-span-5 space-y-8 text-left">
          <div>
            <span className="text-[10px] uppercase font-sans tracking-[0.3em] text-[#7A7A7A] block mb-2">cinematic narratives</span>
            <h2 className="text-3xl font-display font-light text-[#F3F1EB] tracking-tight lowercase">elia's chronicles</h2>
            <p className="text-xs text-[#7A7A7A] italic mt-1 font-serif">moving shadow architecture</p>
          </div>

          <p className="text-xs sm:text-sm text-[#B8B8B8] leading-relaxed font-serif font-light italic">
            "elia documents the intersection of modern brutalist forms and shifting ivory sunlights. by lingering in quiet places, we record the invisible geometry of architectural symmetry."
          </p>

          {/* Clean selection indicators */}
          <div className="space-y-4 pt-4">
            {GENERAL_REELS.map((reel, idx) => (
              <button 
                key={reel.title}
                onClick={() => {
                  setActiveIdx(idx);
                  setIsPlaying(false);
                }}
                className={`w-full text-left p-5 rounded-2xl border transition-all duration-300 flex items-center justify-between group ${
                  activeIdx === idx 
                    ? "bg-[#0D0D0D] border-[#7A7A7A]/40" 
                    : "bg-transparent border-[#1C1C1C]/40 hover:border-[#7A7A7A]/25"
                }`}
              >
                <div>
                  <h3 className="text-xs font-sans font-medium tracking-wider text-[#F3F1EB] lowercase">
                    {reel.title.toLowerCase()}
                  </h3>
                  <p className="text-[11.5px] text-[#7A7A7A] font-sans mt-1 group-hover:text-[#B8B8B8] pr-8 line-clamp-1">
                    {reel.desc}
                  </p>
                </div>
                <div className={`w-2 h-2 rounded-full transition-colors shrink-0 ${activeIdx === idx ? 'bg-white' : 'bg-[#1C1C1C]'}`} />
              </button>
            ))}
          </div>

        </div>

        {/* Right Side: Simple Beautiful Video Canvas Frame with play state */}
        <div className="lg:col-span-7 flex items-center justify-center">
          <div className="w-full max-w-2xl bg-[#0D0D0D] border border-[#1C1C1C]/40 rounded-3xl p-5 shadow-2xl relative overflow-hidden group">
            
            {/* Top Bar label */}
            <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-[#1C1C1C]/40 text-[9px] font-sans tracking-widest text-[#7A7A7A]">
              <span>æther stream selector</span>
              <span>monochrome dynamic</span>
            </div>

            {/* Main Video simulated container */}
            <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-[#1C1C1C]/50 bg-[#050505] text-center flex items-center justify-center grayscale">
              
              <img 
                src={currentReel.src} 
                alt={currentReel.title}
                className={`w-full h-full object-cover select-none pointer-events-none transition-all duration-[30s] ease-linear brightness-[0.8] contrast-[1.1] ${isPlaying ? 'scale-105' : 'scale-100'}`}
              />

              {/* Status playback indicator overlay */}
              <div className="absolute bottom-4 right-4 bg-matte-black/80 border border-[#1C1C1C]/50 px-3.5 py-1 text-[9px] font-sans text-ivory rounded-full shadow-lg flex items-center gap-2 uppercase">
                <span className={`w-1.5 h-1.5 rounded-full ${isPlaying ? 'bg-green-500 animate-pulse' : 'bg-[#7A7A7A]'}`} />
                <span>{isPlaying ? "playing" : "idle"}</span>
              </div>

              {/* Floating central Play overlay action button */}
              {!isPlaying && (
                <button
                  onClick={() => setIsPlaying(true)}
                  className="absolute w-14 h-14 rounded-full bg-ivory text-matte-black hover:bg-mist-silver hover:scale-105 transition-all shadow-2xl flex items-center justify-center z-10"
                  aria-label="Play current selection"
                >
                  <Play className="w-5 h-5 fill-matte-black stroke-matte-black translate-x-0.5" />
                </button>
              )}

              {isPlaying && (
                <button
                  onClick={() => setIsPlaying(false)}
                  className="absolute inset-0 w-full h-full flex items-center justify-center opacity-0 hover:opacity-100 bg-black/40 transition-all z-10"
                  aria-label="Pause playback"
                >
                  <div className="w-14 h-14 rounded-full bg-ivory text-matte-black flex items-center justify-center">
                    <Pause className="w-5 h-5 fill-matte-black stroke-matte-black" />
                  </div>
                </button>
              )}
            </div>

            {/* Info label under play deck */}
            <div className="mt-4 pt-3.5 border-t border-[#1C1C1C]/40 flex items-center justify-between text-[11px] text-[#7A7A7A] font-sans lowercase">
              <span>stream: {currentReel.title.toLowerCase()}</span>
              <span>active landscape perspective</span>
            </div>

          </div>
        </div>

      </div>

    </section>
  );
}
