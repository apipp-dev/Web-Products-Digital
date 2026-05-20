import React from "react";

export default function Footer() {
  return (
    <footer className="border-t border-[#1C1C1C]/40 py-16 px-6 bg-[#050505] text-[#7A7A7A] text-left">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
        
        {/* Brand column */}
        <div className="flex flex-col space-y-4">
          <span className="font-display font-light text-[17px] tracking-[0.1em] text-[#F3F1EB] lowercase">
            æther
          </span>
          <p className="text-[11.5px] leading-relaxed max-w-[280px] font-sans font-light">
            a luxurious monochrome dynamic workspace curated for creative directors, cinematographers, and digital curators who appreciate raw shadow and silent layouts.
          </p>
        </div>

        {/* Directory column */}
        <div className="flex flex-col space-y-3">
          <span className="text-[10px] font-sans tracking-widest text-[#F3F1EB] uppercase font-semibold">explore</span>
          <a href="#marketplace" className="text-[11px] hover:text-[#F3F1EB] transition-colors">marketplace archive</a>
          <a href="#creators" className="text-[11px] hover:text-[#F3F1EB] transition-colors">featured creators hub</a>
          <a href="#elia-notes" className="text-[11px] hover:text-[#F3F1EB] transition-colors">cinematic spotlight selection</a>
        </div>

        {/* Details column */}
        <div className="flex flex-col space-y-3">
          <span className="text-[10px] font-sans tracking-widest text-[#F3F1EB] uppercase font-semibold">contact</span>
          <span className="text-[11px] text-[#7A7A7A] block">general inquiries: studio@aether.net</span>
          <span className="text-[11px] text-[#7A7A7A] block">locations: tokyo / stockholm workspace</span>
          <span className="text-[11px] text-[#7A7A7A] block">&copy; 2026 æther systems inc. all rights reserved.</span>
        </div>

      </div>

      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-[#1C1C1C]/40 flex flex-col md:flex-row items-center justify-between gap-4 text-[9px] font-sans tracking-widest uppercase text-[#555]">
        <span>designed for timeless visual equilibrium.</span>
        <div className="flex items-center gap-4">
          <span>privacy manifests</span>
          <span>•</span>
          <span>intellectual framing</span>
        </div>
      </div>
    </footer>
  );
}
