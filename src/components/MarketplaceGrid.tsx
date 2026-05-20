import React from "react";
import { Search } from "lucide-react";
import { DigitalAsset } from "../types";

interface MarketplaceGridProps {
  assets: DigitalAsset[];
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
  searchTerm: string;
  onSearchChange: (val: string) => void;
  onInspectAsset: (asset: DigitalAsset) => void;
  onDownloadAsset: (asset: DigitalAsset) => void;
  isDownloadingId: string | null;
}

export default function MarketplaceGrid({
  assets,
  selectedCategory,
  onSelectCategory,
  searchTerm,
  onSearchChange,
  onInspectAsset,
  onDownloadAsset,
  isDownloadingId
}: MarketplaceGridProps) {
  
  const categories = ["all", "luts", "presets", "templates", "motion", "e-books"];

  return (
    <section id="marketplace" className="py-24 px-6 max-w-7xl mx-auto">
      
      {/* Category header section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 border-b border-[#1C1C1C]/40 pb-12">
        <div className="text-left">
          <span className="text-[10px] uppercase font-sans tracking-[0.3em] text-[#7A7A7A] block mb-2">curated archive</span>
          <h2 className="text-3xl font-display font-light text-[#F3F1EB] tracking-tight lowercase">silent marketplace</h2>
        </div>

        {/* Quietly refined Filters and search */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
          
          {/* Soft search bar */}
          <div className="relative">
            <input
              type="text"
              placeholder="query the void..."
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              className="bg-[#0D0D0D] border border-[#1C1C1C]/60 rounded-full text-xs px-5 py-2.5 pl-10 text-[#F3F1EB] placeholder-[#7A7A7A]/75 focus:outline-none focus:border-[#7A7A7A] w-full sm:w-60 font-sans tracking-wide transition-all uppercase text-[9px]"
              id="marketplace-search"
            />
            <Search className="w-4.5 h-4.5 text-[#7A7A7A] absolute left-3.5 top-2.5" />
          </div>

          {/* Clean minimal categories selection buttons */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => onSelectCategory(cat)}
                className={`px-4 py-2 text-[10.5px] font-sans tracking-widest border rounded-full transition-all shrink-0 select-none lowercase ${
                  selectedCategory.toLowerCase() === cat.toLowerCase()
                    ? "bg-[#F3F1EB] text-[#050505] border-[#F3F1EB] font-semibold"
                    : "text-[#7A7A7A] border-[#1C1C1C]/80 hover:border-[#7A7A7A] hover:text-[#F3F1EB]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Spacious elegant product cards grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
        
        {assets.length === 0 ? (
          <div className="col-span-1 sm:col-span-2 lg:col-span-3 border border-dashed border-[#1C1C1C] p-20 rounded-3xl text-center text-[#7A7A7A]">
            <p className="text-sm font-sans uppercase tracking-widest mb-1">no archive records found</p>
            <p className="text-xs font-serif font-light italic">No matching assets were located in the active sequence.</p>
          </div>
        ) : (
          assets.map((asset) => {
            return (
              <div 
                key={asset.id}
                onClick={() => onInspectAsset(asset)}
                className="group cursor-pointer flex flex-col space-y-4 text-left transition-all duration-500 transform hover:-translate-y-2 hover:scale-[1.025]"
                id={`asset-card-${asset.id}`}
              >
                
                {/* Product image - aspect ratio matches perfectly, very simple, soft shadow hover */}
                <div className="relative aspect-[3/2] rounded-3xl overflow-hidden bg-[#0D0D0D] border border-[#1C1C1C]/40 grayscale transition-all duration-700 ease-out shadow-[0_8px_30px_rgba(0,0,0,0.3)] group-hover:shadow-[0_28px_60px_-10px_rgba(0,0,0,0.75)] group-hover:border-[#7A7A7A]/35">
                  <img 
                    src={asset.image} 
                    alt={asset.title}
                    className="w-full h-full object-cover transition-transform duration-[1500ms] group-hover:scale-105 pointer-events-none"
                  />
                  {/* Subtle dark filter layer */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-80" />
                </div>

                {/* Minimalist product information */}
                <div className="px-3 flex items-start justify-between">
                  <div className="space-y-1">
                    <h3 className="text-[13px] font-sans font-medium tracking-wide text-[#F3F1EB] lowercase">
                      {asset.title}
                    </h3>
                    <p className="text-[11.5px] text-[#7A7A7A] font-serif italic lowercase">
                      by {asset.creator}
                    </p>
                  </div>
                  
                  {/* Price/Free tag badge */}
                  <span className="text-[11.5px] font-sans font-medium tracking-wide text-[#F3F1EB] bg-[#0D0D0D] rounded-full border border-[#1C1C1C]/60 px-3.5 py-1 uppercase scale-95">
                    {asset.price}
                  </span>
                </div>

              </div>
            );
          })
        )}

      </div>
      
    </section>
  );
}
