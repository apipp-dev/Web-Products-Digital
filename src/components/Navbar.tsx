import React, { useState, useEffect } from "react";
import { Search, Clock, LogIn, LogOut, Disc, Terminal } from "lucide-react";

interface NavbarProps {
  onSearch: (term: string) => void;
  onNavigate: (section: string) => void;
  onOpenSellModal: () => void;
  onOpenSynth: () => void;
  activeSection: string;
  isYangLight?: boolean;
  userProfile?: { email: string; displayName: string } | null;
  onOpenAuth?: () => void;
  onSignOut?: () => void;
}

export default function Navbar({ 
  onSearch, 
  onNavigate, 
  onOpenSellModal, 
  onOpenSynth, 
  activeSection,
  isYangLight = false,
  userProfile = null,
  onOpenAuth = () => {},
  onSignOut = () => {}
}: NavbarProps) {
  const [searchTerm, setSearchTerm] = useState("");

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchTerm);
  };

  const navBg = isYangLight ? "bg-[#F3F1EB]/70 border-[#D1CEBF]/35" : "bg-[#050505]/75 border-[#1C1C1C]/40";
  const textColor = isYangLight ? "text-[#050505]" : "text-[#F3F1EB]";
  const subTextColor = isYangLight ? "text-[#7A7A7A]" : "text-[#7A7A7A]";
  const buttonBg = isYangLight ? "bg-[#050505] text-[#F3F1EB] hover:bg-[#1C1C1C]" : "bg-[#F3F1EB] text-[#050505] hover:bg-[#B8B8B8]";
  const searchBg = isYangLight ? "bg-[#EBE7DD]/90 text-[#050505]" : "bg-[#0D0D0D] text-[#F3F1EB]";

  return (
    <div className="fixed top-4 left-0 right-0 z-100 flex justify-center px-4 pointer-events-none md:px-8">
      <nav className={`w-full max-w-5xl rounded-full border shadow-[0_24px_50px_-12px_rgba(0,0,0,0.5)] backdrop-blur-2xl transition-all duration-700 pointer-events-auto flex items-center justify-between h-14 px-6 md:px-8 ${navBg}`}>
        
        {/* Brand Logo - The Seasons Feel */}
        <div 
          onClick={() => onNavigate("hero")} 
          className="flex items-center gap-2 cursor-pointer group"
        >
          <div className="relative w-5 h-5 flex items-center justify-center">
            <span className={`absolute font-display text-base tracking-widest font-light transition-transform duration-700 group-hover:rotate-180 ${textColor}`}>
              æ
            </span>
          </div>
          <span className={`font-display font-light text-[15px] tracking-[0.15em] lowercase ${textColor}`}>
            æther
          </span>
        </div>

        {/* Center Menu Links (Poppins, clean, lowercase, spacious) */}
        <div className="hidden md:flex items-center gap-6">
          <button
            onClick={() => onNavigate("marketplace")}
            className={`text-[12.5px] tracking-wide transition-colors duration-300 font-sans hover:${textColor} ${
              activeSection === "marketplace" ? textColor : subTextColor
            }`}
          >
            marketplace
          </button>
          
          <button
            onClick={() => {
              onNavigate("marketplace");
              onSearch("free");
            }}
            className={`text-[12.5px] tracking-wide transition-colors duration-300 font-sans hover:${textColor} ${subTextColor}`}
          >
            free assets
          </button>

          <button
            onClick={() => onNavigate("creators")}
            className={`text-[12.5px] tracking-wide transition-colors duration-300 font-sans hover:${textColor} ${
              activeSection === "creators" ? textColor : subTextColor
            }`}
          >
            creators
          </button>

          <button
            onClick={() => onNavigate("elia-notes")}
            className={`text-[12.5px] tracking-wide transition-colors duration-300 font-sans hover:${textColor} ${
              activeSection === "elia-notes" ? textColor : subTextColor
            }`}
          >
            collections
          </button>

          {userProfile && (
            <button
              onClick={() => onNavigate("dashboard")}
              className={`text-[12.5px] tracking-wide transition-colors duration-300 font-sans font-medium hover:text-cyan-400 text-cyan-500`}
            >
              dashboard
            </button>
          )}
        </div>

        {/* Right side interactions */}
        <div className="flex items-center gap-4">
          
          {/* Subtle minimal query field */}
          <form onSubmit={handleSearchSubmit} className="relative hidden lg:block">
            <input
              type="text"
              placeholder="search..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                onSearch(e.target.value);
              }}
              className={`text-[11.5px] px-3.5 py-1 pl-7 rounded-full w-28 focus:w-36 transition-all duration-500 font-sans font-light bg-transparent focus:outline-none placeholder-soft-ash/70 ${searchBg}`}
            />
            <Search className={`w-3 h-3 absolute left-2.5 top-2.5 ${subTextColor}`} />
          </form>

          {/* Synth launch */}
          <button
            onClick={onOpenSynth}
            className={`hidden sm:flex items-center gap-1 text-[11px] font-sans hover:text-white transition-colors uppercase ${subTextColor}`}
            title="ai synthesis workspace"
          >
            <Disc className="w-3.5 h-3.5 text-soft-ash hover:rotate-90 transition-transform duration-500" />
            <span className="tracking-widest text-[#7A7A7A] text-[9.5px]">synth</span>
          </button>

          {/* Sell Button */}
          <button 
            type="button"
            onClick={onOpenSellModal}
            className={`text-[11px] px-4 py-1.5 transition-all duration-300 font-medium rounded-full cursor-pointer hover:scale-[1.03] active:scale-[0.97] ${buttonBg}`}
          >
            sell
          </button>

          {/* Auth State */}
          {userProfile ? (
            <div className="flex items-center gap-2">
              <span className={`text-[11px] font-sans font-medium tracking-wide ${textColor}`}>
                {userProfile.displayName.toLowerCase()}
              </span>
              <button
                type="button"
                onClick={onSignOut}
                className="text-[10px] text-red-400 hover:text-red-300 font-sans tracking-wide transition-colors"
                title="Sign out"
              >
                [exit]
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={onOpenAuth}
              className={`text-[11px] font-sans font-medium hover:text-white transition-colors px-2.5 ${subTextColor}`}
            >
              sign in
            </button>
          )}

        </div>

      </nav>
    </div>
  );
}
