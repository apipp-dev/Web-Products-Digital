import React from "react";
import { User, Compass } from "lucide-react";
import { Creator } from "../types";

interface CreatorShowcaseProps {
  creators: Creator[];
  onSelectCreator: (name: string) => void;
}

export default function CreatorShowcase({ creators, onSelectCreator }: CreatorShowcaseProps) {
  return (
    <section id="creators" className="py-24 px-6 max-w-7xl mx-auto">
      
      {/* Title block */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-[#1C1C1C]/40 pb-8 text-left">
        <div>
          <span className="text-[10px] uppercase font-sans tracking-[0.3em] text-[#7A7A7A] block mb-2">global curators</span>
          <h2 className="text-3xl font-display font-light text-[#F3F1EB] tracking-tight lowercase">featured creators</h2>
        </div>
        <div className="mt-2 md:mt-0 font-sans text-[10px] text-[#7A7A7A] tracking-wider uppercase">
          cinematographers & visual artists
        </div>
      </div>

      {/* Grid of Creators */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {creators.map((creator) => (
          <div 
            key={creator.id}
            className="group bg-[#0D0D0D] border border-[#1C1C1C]/40 hover:border-[#7A7A7A]/30 rounded-3xl p-8 transition-all duration-500 hover:shadow-2xl flex flex-col justify-between text-left space-y-6"
          >
            <div className="space-y-4">
              {/* Header profile cards: Avatar and name */}
              <div className="flex items-center gap-4">
                <div className="relative w-12 h-12 rounded-full overflow-hidden border border-[#1C1C1C] bg-[#050505] grayscale">
                  {creator.avatar ? (
                    <img 
                      src={creator.avatar} 
                      alt={creator.name} 
                      className="w-full h-full object-cover transition-all"
                    />
                  ) : (
                    <div className="w-full h-full bg-[#1C1C1C] flex items-center justify-center">
                      <User className="w-5 h-5 text-soft-ash" />
                    </div>
                  )}
                </div>

                <div>
                  <h3 className="text-sm font-sans font-medium text-[#F3F1EB] tracking-wide lowercase">
                    {creator.name}
                  </h3>
                  <span className="text-[10.5px] text-[#7A7A7A] font-sans tracking-widest block font-light">
                    {creator.totalAssets} curated materials
                  </span>
                </div>
              </div>

              {/* Tag system */}
              <div className="flex flex-wrap gap-1.5 pt-2">
                {creator.styleTags.map((tag) => (
                  <span 
                    key={tag}
                    className="px-3 py-1 rounded-full text-[9px] font-sans bg-[#1C1C1C]/35 border border-[#1C1C1C]/60 text-[#B8B8B8] lowercase font-light"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Biography story in serif Lora font */}
              <p className="text-[12px] sm:text-[13px] text-[#B8B8B8] leading-relaxed font-serif font-light italic pt-2">
                "{creator.bio || "Deep, quiet, cinematic expressions focused exclusively on spatial geometry and pristine monochrome light profiles."}"
              </p>
            </div>

            {/* Simulated Works Showcase preview thumbnail */}
            <div className="relative aspect-[16/7] w-full rounded-2xl overflow-hidden grayscale border border-[#1C1C1C]/65 bg-[#050505]">
              <img 
                src={creator.featuredWorkUrl} 
                alt={`${creator.name} featured work`}
                className="w-full h-full object-cover transition-transform duration-[1500ms] group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-matte-black/30" />

              <button
                onClick={() => onSelectCreator(creator.name)}
                className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 bg-matte-black/80 transition-opacity duration-300 text-[10px] font-sans font-semibold tracking-widest text-ivory lowercase gap-1.5"
              >
                <span>browse archives</span>
                <Compass className="w-3.5 h-3.5" />
              </button>
            </div>

          </div>
        ))}
      </div>

    </section>
  );
}
