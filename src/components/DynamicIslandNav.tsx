import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Menu, 
  Search, 
  User, 
  Sparkles, 
  X, 
  Grid,
  Compass,
  Feather,
  Sliders,
  Moon,
  Sun,
  Plus
} from "lucide-react";

interface DynamicIslandNavProps {
  onSearch: (term: string) => void;
  onNavigate: (section: string) => void;
  onOpenSellModal: () => void;
  onOpenSynth: () => void;
  selectedCategory: string;
  onSelectCategory: (cat: string) => void;
  activeSection: string;
  dualityBalance: number;
  onAdjustDuality: (val: number) => void;
  isYangLight: boolean;
  userProfile?: { email: string; displayName: string } | null;
  onOpenAuth?: () => void;
  onSignOut?: () => void;
}

export default function DynamicIslandNav({
  onSearch,
  onNavigate,
  onOpenSellModal,
  onOpenSynth,
  selectedCategory,
  onSelectCategory,
  activeSection,
  dualityBalance,
  onAdjustDuality,
  isYangLight,
  userProfile = null,
  onOpenAuth = () => {},
  onSignOut = () => {}
}: DynamicIslandNavProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [localSearch, setLocalSearch] = useState("");
  const islandRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (islandRef.current && !islandRef.current.contains(e.target as Node)) {
        setIsExpanded(false);
        setProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const triggerNavigation = (section: string) => {
    onNavigate(section);
    setIsExpanded(false);
  };

  const handleFreeAssets = () => {
    onSelectCategory("all");
    onSearch("free");
    const el = document.getElementById("marketplace");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    setIsExpanded(false);
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setLocalSearch(val);
    onSearch(val);
  };

  const handleQuickDuality = (target: number) => {
    onAdjustDuality(target);
  };

  return (
    <div 
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-130 pointer-events-auto"
      ref={islandRef}
    >
      <AnimatePresence mode="wait">
        {!isExpanded ? (
          /* Colapsed spatial pill */
          <motion.div
            key="collapsed-pill"
            layoutId="dynamic-island-container"
            transition={{ type: "spring", stiffness: 350, damping: 30 }}
            onClick={() => setIsExpanded(true)}
            className="flex items-center gap-4 px-5 py-2.5 rounded-full bg-[#0D0D0D]/90 backdrop-blur-2xl border border-[#1C1C1C]/65 shadow-[0_24px_50px_rgba(0,0,0,0.65)] cursor-pointer group hover:border-[#7A7A7A]/40 transition-colors select-none"
            style={{ originY: 1 }}
            id="ael-dynamic-island-trigger"
          >
            <div className="flex items-center gap-2">
              <Menu className="w-3.5 h-3.5 text-ivory/60" />
              <span className="text-[10px] font-sans uppercase tracking-[0.2em] text-ivory/60 font-medium group-hover:text-white transition-colors">
                nav menu
              </span>
            </div>

            <span className="w-[1px] h-3 bg-[#1C1C1C]" />

            {/* Duality circle preview */}
            <div className="flex items-center gap-2">
              <div className="relative w-4 h-4 rounded-full overflow-hidden border border-[#1C1C1C] flex transition-transform group-hover:rotate-180 duration-1000">
                <div 
                  className="bg-[#050505]" 
                  style={{ width: `${(1 - dualityBalance) * 100}%` }}
                />
                <div 
                  className="bg-[#F3F1EB]"
                  style={{ width: `${dualityBalance * 100}%` }}
                />
              </div>
              <span className="text-[9.5px] font-sans text-soft-ash font-light">
                {(dualityBalance * 100).toFixed(0)}%
              </span>
            </div>
          </motion.div>
        ) : (
          /* Expanded spatial panel dialog */
          <motion.div
            key="expanded-island"
            layoutId="dynamic-island-container"
            transition={{ type: "spring", stiffness: 350, damping: 28 }}
            className="w-[340px] sm:w-[370px] rounded-3xl border border-[#1C1C1C] bg-[#0D0D0D] shadow-[0_30px_70px_rgba(0,0,0,0.95)] overflow-hidden flex flex-col p-4 text-left"
            style={{ originY: 1 }}
          >
            
            {/* Header */}
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#1C1C1C]/40 text-left">
              <div className="flex items-center gap-2 cursor-pointer" onClick={() => triggerNavigation("hero")}>
                <span className="text-[11px] font-display text-white tracking-[0.15em] lowercase">
                  æther space
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onOpenSellModal();
                    setIsExpanded(false);
                  }}
                  className="px-3 py-1 rounded-full bg-ivory text-black text-[9px] font-sans hover:bg-mist-silver transition-all flex items-center gap-0.5 lowercase font-medium cursor-pointer"
                >
                  <Plus className="w-3 h-3 text-black stroke-[2.5]" />
                  <span>sell</span>
                </button>

                <button
                  type="button"
                  onClick={() => setIsExpanded(false)}
                  className="p-1.5 rounded-full bg-[#1A1A1A] hover:bg-graphite text-soft-ash hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Profile Drawer Overlay */}
            {profileOpen ? (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="my-3 p-4 rounded-2xl bg-[#050505] border border-[#1C1C1C] text-left space-y-4"
              >
                <div className="flex items-center justify-between border-b border-[#1C1C1C]/40 pb-2">
                  <span className="text-[10px] font-sans text-soft-ash lowercase tracking-wider">
                    creator account
                  </span>
                  <button 
                    onClick={() => setProfileOpen(false)}
                    className="text-[10px] font-sans text-ivory hover:underline lowercase"
                  >
                    back
                  </button>
                </div>

                {userProfile ? (
                  <>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full border border-[#1C1C1C] bg-[#121212] flex items-center justify-center shrink-0">
                        <span className="text-xs text-white">æ</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className="text-[11px] text-white block font-medium">
                          {userProfile.displayName.toLowerCase()}
                        </span>
                        <span className="text-[9px] text-[#7A7A7A] block truncate lowercase font-light">
                          {userProfile.email}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        triggerNavigation("dashboard");
                        setProfileOpen(false);
                      }}
                      className="w-full py-2 bg-cyan-950/30 hover:bg-cyan-900/45 border border-cyan-900/40 text-cyan-400 hover:text-cyan-200 rounded-xl text-[10px] font-sans lowercase tracking-wide transition-all cursor-pointer block text-center font-medium"
                    >
                      open creator dashboard
                    </button>
                    
                    <button
                      type="button"
                      onClick={() => {
                        onSignOut();
                        setProfileOpen(false);
                      }}
                      className="w-full py-2 bg-red-950/20 hover:bg-red-900/30 border border-red-900/40 text-red-400 hover:text-red-300 rounded-xl text-[10px] font-sans lowercase tracking-wide transition-all cursor-pointer"
                    >
                      disconnect [exit]
                    </button>
                  </>
                ) : (
                  <div className="text-center py-2 space-y-3">
                    <span className="text-[11px] font-sans text-[#7A7A7A] block lowercase font-light">
                      disconnected
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        onOpenAuth();
                        setIsExpanded(false);
                      }}
                      className="w-full py-2.5 rounded-xl bg-[#F3F1EB] text-black text-[10.5px] font-sans font-semibold lowercase tracking-wide hover:bg-[#B8B8B8] transition-colors cursor-pointer"
                    >
                      authenticate
                    </button>
                  </div>
                )}
              </motion.div>
            ) : (
              /* Navigation menu options grid */
              <div className="grid grid-cols-3 gap-2 my-3">
                
                <button
                  onClick={() => triggerNavigation("marketplace")}
                  className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-1.5 transition-all text-center lowercase ${
                    activeSection === "marketplace"
                      ? "bg-[#1C1C1C] border-[#7A7A7A]/40 text-white"
                      : "bg-[#050505] hover:bg-[#1C1C1C] border-[#1C1C1C]/85 text-ivory/80 hover:text-white"
                  }`}
                >
                  <Grid className="w-4 h-4 text-[#B8B8B8]" />
                  <span className="text-[10px] font-sans tracking-wide">market</span>
                </button>

                <button
                  onClick={() => triggerNavigation("elia-notes")}
                  className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-1.5 transition-all text-center lowercase ${
                    activeSection === "elia-notes"
                      ? "bg-[#1C1C1C] border-[#7A7A7A]/40 text-white"
                      : "bg-[#050505] hover:bg-[#1C1C1C] border-[#1C1C1C]/85 text-ivory/80 hover:text-white"
                  }`}
                >
                  <Compass className="w-4 h-4 text-[#B8B8B8]" />
                  <span className="text-[10px] font-sans tracking-wide">collection</span>
                </button>

                <button
                  onClick={() => triggerNavigation("creators")}
                  className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-1.5 transition-all text-center lowercase ${
                    activeSection === "creators"
                      ? "bg-[#1C1C1C] border-[#7A7A7A]/40 text-white"
                      : "bg-[#050505] hover:bg-[#1C1C1C] border-[#1C1C1C]/85 text-ivory/80 hover:text-white"
                  }`}
                >
                  <Feather className="w-4 h-4 text-[#B8B8B8]" />
                  <span className="text-[10px] font-sans tracking-wide">creators</span>
                </button>

                <button
                  onClick={handleFreeAssets}
                  className="p-3 rounded-xl bg-[#050505] hover:bg-[#1C1C1C] border border-[#1C1C1C]/85 text-ivory/80 hover:text-white flex flex-col items-center justify-center gap-1.5 transition-all text-center lowercase"
                >
                  <Sparkles className="w-4 h-4 text-yellow-400" />
                  <span className="text-[10px] font-sans tracking-wide">free index</span>
                </button>

                {/* Instant query search preview */}
                <div 
                  className="p-2.5 rounded-xl bg-[#050505] border border-[#1C1C1C]/85 flex flex-col items-center justify-center gap-1 transition-all"
                >
                  <Search className="w-3.5 h-3.5 text-soft-ash" />
                  <input 
                    type="text"
                    placeholder="query..."
                    value={localSearch}
                    onChange={handleSearchChange}
                    className="w-full text-center text-[9px] font-sans bg-transparent outline-none text-white placeholder-[#7A7A7A] lowercase font-light"
                    title="live search"
                  />
                </div>

                <button
                  onClick={() => {
                    setProfileOpen(true);
                  }}
                  className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-1.5 transition-all text-center lowercase ${
                    profileOpen
                      ? "bg-ivory text-black border-white"
                      : "bg-[#050505] hover:bg-[#1C1C1C] border-[#1C1C1C]/85 text-ivory/80 hover:text-white"
                  }`}
                >
                  <User className="w-4 h-4 text-[#B8B8B8]" />
                  <span className="text-[10px] font-sans tracking-wide">profile</span>
                </button>

              </div>
            )}

            {/* Duality Balance adjustment slider */}
            <div className="bg-[#050505] p-3 rounded-2xl border border-[#1C1C1C]/75 flex flex-col gap-2 mt-1">
              <div className="flex items-center justify-between text-[8px] font-sans tracking-widest text-[#7A7A7A] uppercase">
                <span className="flex items-center gap-1">
                  <Moon className="w-3 h-3 text-soft-ash" />
                  <span>yin dark room focus</span>
                </span>
                <span className="flex items-center gap-1 justify-end">
                  <span>yang exhibition light</span>
                  <Sun className="w-3 h-3 text-yellow-400" />
                </span>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => handleQuickDuality(0.15)}
                  className={`w-3.5 h-3.5 rounded-full border bg-black transition-all ${
                    dualityBalance <= 0.3 ? "border-white scale-110" : "border-[#1C1C1C] opacity-60 hover:opacity-100"
                  }`}
                />

                <div className="flex-1 flex items-center">
                  <input 
                    type="range"
                    min="0.05"
                    max="0.95"
                    step="0.05"
                    value={dualityBalance}
                    onChange={(e) => onAdjustDuality(parseFloat(e.target.value))}
                    className="w-full h-1 bg-[#1C1C1C] rounded-lg appearance-none cursor-pointer accent-ivory"
                    id="dynamic-island-duality-range"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => handleQuickDuality(0.75)}
                  className={`w-3.5 h-3.5 rounded-full border bg-[#F3F1EB] transition-all ${
                    dualityBalance >= 0.6 ? "border-white scale-110" : "border-[#1C1C1C] opacity-60 hover:opacity-100"
                  }`}
                />
              </div>

              <div className="text-[8px] text-[#7A7A7A] font-sans text-center mt-1 border-t border-[#1C1C1C]/40 pt-1.5 lowercase">
                {dualityBalance < 0.35 
                  ? "shadow yin mode — deep matte focus style" 
                  : dualityBalance > 0.65 
                    ? "exhibition yang mode — soft ivory exhibition style" 
                    : "balanced space — dynamic equilibrium"}
              </div>
            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
