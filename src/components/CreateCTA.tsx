import React from "react";
import { Plus, ArrowUpRight } from "lucide-react";

interface CreateCTAProps {
  onOpenSellModal: () => void;
}

export default function CreateCTA({ onOpenSellModal }: CreateCTAProps) {
  return (
    <section className="py-24 px-6 max-w-7xl mx-auto">
      
      <div className="relative bg-[#0D0D0D] border border-[#1C1C1C]/65 rounded-3xl p-10 md:p-16 overflow-hidden text-center max-w-5xl mx-auto shadow-2xl">
        
        {/* Soft decorative visual cues in the background */}
        <div className="absolute top-0 left-0 w-32 h-32 border-t border-l border-[#1C1C1C]/40 rounded-tl-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-32 h-32 border-b border-r border-[#1C1C1C]/40 rounded-br-3xl pointer-events-none" />

        <div className="relative z-10 max-w-2xl mx-auto space-y-6">
          <span className="text-[10px] uppercase font-sans tracking-[0.3em] text-[#7A7A7A] block">
            creator application
          </span>

          <h2 className="text-4xl sm:text-5xl font-display font-light text-[#F3F1EB] tracking-tighter lowercase leading-snug">
            build your space.<br />
            no friction.
          </h2>

          <p className="text-xs sm:text-sm text-[#B8B8B8] leading-relaxed font-sans font-light">
            publish your custom luts, lightroom creative presets, motion assets, and digital guidelines with our global curated community. zero transaction barriers, straight-forward distribution.
          </p>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button 
              onClick={onOpenSellModal}
              className="px-8 py-3.5 bg-[#F3F1EB] text-[#050505] text-xs uppercase tracking-widest font-semibold rounded-full hover:bg-[#B8B8B8] hover:scale-[1.01] transition-all duration-300 shadow flex items-center gap-2 cursor-pointer"
              id="cta-launch-space-btn"
            >
              <Plus className="w-4 h-4 text-[#050505] stroke-[2.5]" />
              <span>launch your space</span>
            </button>
            <a 
              href="#creators"
              className="px-8 py-3.5 border border-[#1C1C1C] hover:border-[#7A7A7A] text-ivory text-xs uppercase tracking-widest font-medium rounded-full transition-all duration-300 flex items-center gap-1.5"
            >
              <span>meet our creators</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-soft-ash" />
            </a>
          </div>

        </div>

      </div>

    </section>
  );
}
