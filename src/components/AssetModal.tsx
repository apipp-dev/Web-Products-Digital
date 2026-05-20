import React from "react";
import { X, Download } from "lucide-react";
import { DigitalAsset } from "../types";

interface AssetModalProps {
  asset: DigitalAsset;
  onClose: () => void;
  onDownload: (asset: DigitalAsset) => void;
  isDownloading: boolean;
  downloadStepText: string;
}

export default function AssetModal({ asset, onClose, onDownload, isDownloading, downloadStepText }: AssetModalProps) {
  
  const displaySpecs = asset.specs || {
    "file format": "CUBE 3D creative LUT",
    "log profile support": "neutral s-log / log-c/ raw rec 709",
    "creative influence": "silver halide nitrate emulation scan",
    "recommended exposure bias": "balanced middle gray",
    "compressed weight": "1.8 mb"
  };

  return (
    <div className="fixed inset-0 z-150 flex items-center justify-center p-4 md:p-6 bg-matte-black/85 backdrop-blur-xl animate-fade-in text-left">
      
      {/* Container Card */}
      <div 
        className="relative w-full max-w-2xl bg-[#0D0D0D] border border-[#1C1C1C]/65 rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Top-right close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-40 p-1.5 rounded-full bg-black/60 border border-[#1C1C1C]/40 text-[#7A7A7A] hover:text-[#F3F1EB] transition-colors cursor-pointer"
          aria-label="Close modal dialog"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Left column: Visual graphic Image Section */}
        <div className="md:w-5/12 relative aspect-[4/3] md:aspect-auto bg-[#050505] grayscale border-b md:border-b-0 md:border-r border-[#1C1C1C]/40">
          <img 
            src={asset.image} 
            alt={asset.title} 
            className="w-full h-full object-cover pointer-events-none"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80" />
          
          <div className="absolute bottom-5 left-5 right-5 text-left text-ivory">
            <span className="px-2.5 py-0.5 rounded-full text-[9px] font-sans tracking-widest bg-ivory text-black uppercase font-bold inline-block mb-1.5 lowercase">
              {asset.category.toLowerCase()}
            </span>
          </div>
        </div>

        {/* Right column: Technical specs sheet */}
        <div className="md:w-7/12 p-6 md:p-8 flex flex-col justify-between h-[450px] md:h-auto overflow-y-auto">
          
          <div className="space-y-6">
            <div>
              <span className="text-[10px] uppercase tracking-[0.3em] text-[#7A7A7A] block font-sans">composition attributes</span>
              <h3 className="text-2xl font-display font-light text-white tracking-tight mt-1 lowercase">
                {asset.title}
              </h3>
              <p className="text-[11px] text-[#7A7A7A] mt-1 font-sans font-light">
                curator: {asset.creator}
              </p>
            </div>

            {/* Description brief text */}
            <p className="text-[12.5px] text-[#B8B8B8] leading-relaxed font-sans font-light font-serif italic">
              "{asset.description || "Designed to establish a perfectly balanced, low-noise monochrome dynamic grading curve. Crafted according to standard neutral illumination frameworks."}"
            </p>

            {/* Structured Specifications Panel Table */}
            <div className="space-y-2 border-t border-[#1C1C1C]/40 pt-4 text-left">
              <span className="text-[10px] text-[#7A7A7A] tracking-wider font-sans block mb-2 lowercase">attributes specification</span>
              <div className="grid grid-cols-1 gap-1.5">
                {Object.entries(displaySpecs).map(([key, value]) => (
                  <div key={key} className="flex justify-between items-center text-[11px] font-sans pb-1.5 border-b border-[#1C1C1C]/30 text-left">
                    <span className="text-[#7A7A7A] lowercase">{key}</span>
                    <span className="text-white text-right font-light lowercase">{value}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Download button panel */}
          <div className="mt-8 pt-4 border-t border-[#1C1C1C]/40">
            <button
              onClick={() => onDownload(asset)}
              disabled={isDownloading}
              className="w-full py-3 text-xs font-sans uppercase bg-ivory hover:bg-mist-silver font-bold tracking-widest text-[#050505] rounded-full transition-all flex items-center justify-center gap-2 cursor-pointer"
              id="modal-download-btn"
            >
              {isDownloading ? (
                <>
                  <div className="w-3.5 h-3.5 border-2 border-matte-black border-t-transparent rounded-full animate-spin" />
                  <span>{downloadStepText}</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4 text-black" />
                  <span>download file ({asset.price})</span>
                </>
              )}
            </button>
          </div>

        </div>

      </div>

    </div>
  );
}
