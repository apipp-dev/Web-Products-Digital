import React, { useState, useRef } from "react";
import { Download, Sparkles } from "lucide-react";
import { DigitalAsset } from "../types";

interface FeaturedAssetProps {
  asset: DigitalAsset;
  onDownload: (asset: DigitalAsset) => void;
  isDownloading: boolean;
  downloadStepText: string;
}

export default function FeaturedAsset({ asset, onDownload, isDownloading, downloadStepText }: FeaturedAssetProps) {
  const [sliderPercent, setSliderPercent] = useState<number>(50);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleDrag = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const relativeX = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (relativeX / rect.width) * 105));
    setSliderPercent(percentage);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (e.buttons === 1) {
      handleDrag(e.clientX);
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches[0]) {
      handleDrag(e.touches[0].clientX);
    }
  };

  return (
    <section id="elia-notes" className="py-24 px-6 max-w-7xl mx-auto">
      
      {/* Title block */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 border-b border-[#1C1C1C]/40 pb-8 text-left">
        <div>
          <span className="text-[10px] uppercase font-sans tracking-[0.3em] text-[#7A7A7A] block mb-2">editorial spotlight</span>
          <h2 className="text-3xl font-display font-light text-[#F3F1EB] tracking-tight lowercase">daily selection</h2>
        </div>
        <div className="mt-2 md:mt-0 font-sans text-[10px] text-[#7A7A7A] tracking-wider uppercase">
          selected monochrome emulsion
        </div>
      </div>

      {/* Grid Layout - elegant, spacious and clean */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 bg-[#0D0D0D]/40 border border-[#1C1C1C]/50 rounded-3xl p-6 lg:p-12 shadow-2xl relative">
        
        {/* Left Interactive Image Comparison Box */}
        <div className="lg:col-span-7 flex flex-col justify-center">
          <div className="mb-4 text-[10px] text-[#7A7A7A] font-sans tracking-widest uppercase text-left">
            <span>drag center divider to toggle original flat map vs creative silver emulsion</span>
          </div>

          <div 
            ref={containerRef}
            onMouseMove={handleMouseMove}
            onTouchMove={handleTouchMove}
            onMouseDown={(e) => handleDrag(e.clientX)}
            className="relative aspect-[16/10] rounded-2xl overflow-hidden cursor-ew-resize select-none border border-[#1C1C1C]/60 bg-[#050505]"
          >
            {/* Base Image: Original Flat Color */}
            <div className="absolute inset-0">
              <img 
                src="https://images.unsplash.com/photo-1503899036084-c55cdd92da26?q=80&w=1200" 
                alt="Flat Original" 
                className="w-full h-full object-cover pointer-events-none grayscale"
              />
              <span className="absolute bottom-4 right-4 bg-matte-black/80 px-3 py-1 text-[9px] font-sans text-ivory tracking-widest uppercase rounded-full">
                raw neutral
              </span>
            </div>

            {/* Top Overlay Image: Custom Monochrome emulsion map */}
            <div 
              className="absolute inset-0 overflow-hidden"
              style={{ width: `${sliderPercent}%` }}
            >
              <img 
                src="https://images.unsplash.com/photo-1503899036084-c55cdd92da26?q=80&w=1200&sat=-100&contrast=1.35" 
                alt="Ael Silent Emulsion" 
                className="absolute inset-0 w-full h-full object-cover max-w-none pointer-events-none grayscale contrast-[1.2] brightness-90"
                style={{ width: containerRef.current?.getBoundingClientRect().width || "100%" }}
              />
              <span className="absolute bottom-4 left-4 bg-ivory text-matte-black font-semibold px-3 py-1 text-[9px] font-sans tracking-widest uppercase rounded-full whitespace-nowrap">
                æther emulsion
              </span>
            </div>

            {/* Slider Divider Controller Grip Pin */}
            <div 
              className="absolute top-0 bottom-0 w-[1px] bg-ivory cursor-ew-resize transition-all flex items-center justify-center z-10"
              style={{ left: `${sliderPercent}%` }}
            >
              <div className="w-8 h-8 rounded-full bg-[#050505] border border-ivory flex items-center justify-center text-xs text-ivory shadow-xl pointer-events-none hover:scale-110">
                ↔
              </div>
            </div>
          </div>
        </div>

        {/* Right Info Details */}
        <div className="lg:col-span-5 flex flex-col justify-between text-left">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <span className="px-3 py-0.5 rounded-full text-[9px] font-sans tracking-widest bg-[#F3F1EB] text-[#050505] uppercase font-bold">lut spec</span>
              <span className="text-[10px] uppercase font-sans tracking-widest text-[#7A7A7A]">creative selection</span>
            </div>

            <h3 className="text-3xl font-display font-light text-[#F3F1EB] tracking-tight lowercase">
              {asset.title}
            </h3>

            <p className="text-[12.5px] text-[#B8B8B8] leading-relaxed font-sans font-light">
              This signature asset is modeled closely after late 1920s orthochromatic nitrate films. Designed to produce quiet, serene silver curves, casting pristine high luminous ivory whites while letting lower shadow zones fall softly into raw pitch-dark matte borders.
            </p>

            <div className="py-2 text-[11.5px] text-[#7A7A7A] space-y-2 border-t border-[#1C1C1C] pt-6 font-serif italic">
              "designed to preserve absolute stillness in every captured frame. every shadow is balanced against the drifting natural light."
            </div>
          </div>

          <div className="mt-8">
            <button
              onClick={() => onDownload(asset)}
              disabled={isDownloading}
              className="w-full py-3.5 text-xs font-sans uppercase bg-[#F3F1EB] hover:bg-[#B8B8B8] hover:scale-[1.01] active:scale-[0.99] font-bold tracking-widest text-[#050505] rounded-full transition-all flex items-center justify-center gap-2"
              id="feature-download-btn"
            >
              {isDownloading ? (
                <>
                  <div className="w-3.5 h-3.5 border-2 border-matte-black border-t-transparent rounded-full animate-spin" />
                  <span>{downloadStepText}</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4 text-matte-black" />
                  <span>download specification (free)</span>
                </>
              )}
            </button>
          </div>

        </div>

      </div>

    </section>
  );
}
