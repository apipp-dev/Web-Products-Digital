import React, { useState, useEffect } from "react";
import { 
  Plus, 
  Terminal, 
  Check, 
  HelpCircle, 
  Info, 
  Sparkles, 
  CircleDot, 
  SlidersHorizontal 
} from "lucide-react";

import { CURATED_ASSETS, FEATURED_CREATORS } from "./data";
import { DigitalAsset } from "./types";

// Import custom modular sections
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import PresetSynth from "./components/PresetSynth";
import FeaturedAsset from "./components/FeaturedAsset";
import MarketplaceGrid from "./components/MarketplaceGrid";
import CreatorShowcase from "./components/CreatorShowcase";
import EliaSocialContent from "./components/EliaSocialContent";
import CreateCTA from "./components/CreateCTA";
import Footer from "./components/Footer";
import AssetModal from "./components/AssetModal";
import SellModal from "./components/SellModal";
import AelCompanion from "./components/AelCompanion";
import DynamicIslandNav from "./components/DynamicIslandNav";
import AuthModal from "./components/AuthModal";
import DownloadModal from "./components/DownloadModal";
import CreatorDashboard from "./components/CreatorDashboard";

export default function App() {
  // Navigation & Search State
  const [activeSection, setActiveSection] = useState("hero");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  
  // Duality Theme Slider (0.0 = Yin/Black, 1.0 = Yang/Ivory) Snapshot
  const [dualityBalance, setDualityBalance] = useState<number>(0.15);
  
  // Core Assets Directory State (supports adding new assets live from forms)
  const [assetsList, setAssetsList] = useState<DigitalAsset[]>([]);
  
  // Interactive Modal UI Hooks
  const [activeAssetDetails, setActiveAssetDetails] = useState<DigitalAsset | null>(null);
  const [showSellModal, setShowSellModal] = useState(false);
  const [showSynth, setShowSynth] = useState(false);
  
  // Custom auth states
  const [userProfile, setUserProfile] = useState<{ email: string; displayName: string } | null>(null);
  const [showAuthModal, setShowAuthModal] = useState(false);

  // Simulated download state metrics
  const [activeDownloadAsset, setActiveDownloadAsset] = useState<DigitalAsset | null>(null);
  const [downloadingAssetId, setDownloadingAssetId] = useState<string | null>(null);
  const [downloadStepText, setDownloadStepText] = useState("");
  const [successToast, setSuccessToast] = useState("");

  // Fetch products and verify active session token on mount
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch("/products");
        if (response.ok) {
          const list = await response.json();
          setAssetsList(list);
        } else {
          // Fallback to static if backend not compiled during build checks
          setAssetsList(CURATED_ASSETS);
        }
      } catch (err) {
        console.error("Failed to load products from API:", err);
        setAssetsList(CURATED_ASSETS);
      }
    };
    fetchProducts();

    const checkActiveSession = async () => {
      const token = localStorage.getItem("aether_token");
      if (token) {
        try {
          const response = await fetch("/auth/me", {
            headers: {
              "Authorization": `Bearer ${token}`
            }
          });
          if (response.ok) {
            const user = await response.json();
            setUserProfile({ email: user.email, displayName: user.displayName });
          } else {
            localStorage.removeItem("aether_token");
            localStorage.removeItem("aether_user");
          }
        } catch (err) {
          console.error("Session verification failed:", err);
        }
      }
    };
    checkActiveSession();
  }, []);

  // Determine active theme styles based on duality division threshold
  const isYangLight = dualityBalance >= 0.45;

  const handleDownloadSimulation = (asset: DigitalAsset) => {
    // Set current active download
    setActiveDownloadAsset(asset);
    
    // Smoothly increment local download count for instant UI reflection
    setAssetsList(prev => 
      prev.map(item => 
        item.id === asset.id ? { ...item, downloads: item.downloads + 1 } : item
      )
    );
  };

  const handlePublishAssetSpec = () => {
    const fetchLatestProducts = async () => {
      try {
        const response = await fetch("/products");
        if (response.ok) {
          const list = await response.json();
          setAssetsList(list);
        }
      } catch (err) {
        console.error(err);
      }
    };
    fetchLatestProducts();
    setSuccessToast("PUBLISHED DIGITALS TO ACTIVE WORKSPACE.");
    setTimeout(() => setSuccessToast(""), 4500);
  };

  const handleDeleteAssetSpec = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this spec item from your sequence?")) return;
    try {
      const token = localStorage.getItem("aether_token");
      const headers: any = {};
      if (token) {
        headers["Authorization"] = `Bearer ${token}`;
      }
      const response = await fetch(`/products/${id}`, {
        method: "DELETE",
        headers
      });
      if (response.ok) {
        setAssetsList(prev => prev.filter(item => item.id !== id));
        setSuccessToast("SPEC MOVED TO SHADOW LAYER.");
        setTimeout(() => setSuccessToast(""), 4000);
      } else {
        setAssetsList(prev => prev.filter(item => item.id !== id));
        setSuccessToast("SPEC REMOVED LOCALLY.");
        setTimeout(() => setSuccessToast(""), 4000);
      }
    } catch (err) {
      console.error(err);
      setAssetsList(prev => prev.filter(item => item.id !== id));
    }
  };

  const handleSearchTrigger = (term: string) => {
    setSearchTerm(term);
    if (term) {
      const el = document.getElementById("marketplace-anchor");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleAelNavigate = (sect: string) => {
    setActiveSection(sect);
    const id = sect === "elia-notes" ? "elia-chronicles-anchor" : `${sect}-anchor`;
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    } else if (sect === "hero") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleAelApplyPreset = (keyword: string) => {
    setShowSynth(true);
    setTimeout(() => {
      const inputEl = document.getElementById("synth-input-mood") as HTMLInputElement;
      if (inputEl) {
        inputEl.value = keyword;
        // dispatch chemical change events since react state relies on values
        const event = new Event("input", { bubbles: true });
        inputEl.dispatchEvent(event);
        
        // click auto trigger synthesis button directly!
        const btnEl = document.getElementById("synth-generate-btn") as HTMLButtonElement;
        if (btnEl) btnEl.click();
      }
    }, 400);
  };

  // Filter grid assets based on active category and search input
  const filteredAssets = assetsList.filter((asset) => {
    const matchesCategory = 
      selectedCategory.toLowerCase() === "all" || 
      asset.category.toLowerCase() === selectedCategory.toLowerCase();
    const matchesSearch = 
      asset.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
      asset.creator.toLowerCase().includes(searchTerm.toLowerCase()) ||
      asset.category.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div 
      className={`min-h-screen transition-colors duration-[800ms] font-sans antialiased overflow-x-hidden ${
        isYangLight 
          ? "bg-[#F3F1EB] text-[#050505] selection:bg-[#050505] selection:text-[#F3F1EB]" 
          : "bg-[#050505] text-[#F3F1EB] selection:bg-[#F3F1EB] selection:text-[#050505]"
      }`}
    >
      
      {/* Dynamic blurred glow border behind Navbar */}
      <div className={`fixed top-0 left-0 w-full h-[1px] z-110 transition-colors duration-[800ms] ${isYangLight ? 'bg-[#D1CEBF]' : 'bg-[#1C1C1C]'}`} />

      {/* Top Navbar Component */}
      <Navbar 
        onSearch={handleSearchTrigger}
        onNavigate={(sect) => {
          setActiveSection(sect);
          const el = document.getElementById(`${sect}-anchor`);
          if (el) {
            el.scrollIntoView({ behavior: "smooth", block: "start" });
          } else if (sect === "hero") {
            window.scrollTo({ top: 0, behavior: "smooth" });
          }
        }}
        onOpenSellModal={() => setShowSellModal(true)}
        onOpenSynth={() => {
          setShowSynth(!showSynth);
          setTimeout(() => {
            const el = document.getElementById("synth-console-anchor");
            if (el) el.scrollIntoView({ behavior: "smooth" });
          }, 100);
        }}
        activeSection={activeSection}
        isYangLight={isYangLight}
        userProfile={userProfile}
        onOpenAuth={() => setShowAuthModal(true)}
        onSignOut={() => {
          setUserProfile(null);
          setSuccessToast("SESSION DISCONNECTED.");
          setTimeout(() => setSuccessToast(""), 4000);
        }}
      />

      {/* Spacing Offset for Fixed Header bar */}
      <div className="h-16" />

      {/* Main Container Layout */}
      <main className="pb-32">
        
        {activeSection === "dashboard" && userProfile ? (
          <div className="max-w-5xl mx-auto px-6 py-12">
            <CreatorDashboard 
              userProfile={userProfile}
              assets={assetsList}
              onDeleteAsset={handleDeleteAssetSpec}
              onOpenSellModal={() => setShowSellModal(true)}
              isYangLight={isYangLight}
              onUpdateProfile={(updatedUser) => setUserProfile(updatedUser)}
            />
          </div>
        ) : (
          <>
            {/* Hero Section */}
            <Hero 
              onExplore={() => {
                const el = document.getElementById("marketplace-anchor");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              onBecomeCreator={() => setShowSellModal(true)}
              dualityBalance={dualityBalance}
            />

            {/* AI Prompt Synthesis Panel Console */}
            {showSynth && (
              <div id="synth-console-anchor" className="scroll-mt-16 border-t border-b border-[#1C1C1C]/10">
                <PresetSynth 
                  onInjectAsset={handlePublishAssetSpec}
                  onClose={() => setShowSynth(false)}
                />
              </div>
            )}

            {/* Curator Spotlight selection with comparison widget */}
            {assetsList[0] && (
              <FeaturedAsset 
                asset={assetsList[0]}
                onDownload={handleDownloadSimulation}
                isDownloading={downloadingAssetId === assetsList[0].id}
                downloadStepText={downloadStepText}
              />
            )}

            {/* Digital Asset Marketplace & Filter Grid */}
            <MarketplaceGrid 
              assets={filteredAssets}
              selectedCategory={selectedCategory}
              onSelectCategory={(cat) => setSelectedCategory(cat)}
              searchTerm={searchTerm}
              onSearchChange={(val) => setSearchTerm(val)}
              onInspectAsset={(asset) => setActiveAssetDetails(asset)}
              onDownloadAsset={handleDownloadSimulation}
              isDownloadingId={downloadingAssetId}
            />

            {/* Creators bio profiles showcase */}
            <CreatorShowcase 
              creators={FEATURED_CREATORS}
              onSelectCreator={(name) => {
                setSearchTerm(name);
                const el = document.getElementById("marketplace-anchor");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
            />

            {/* ELIA's video Chronicles moving reel monitor section */}
            <EliaSocialContent />

            {/* Final minimalist creator CTA banner */}
            <CreateCTA onOpenSellModal={() => setShowSellModal(true)} />
          </>
        )}

      </main>

      {/* Luxury Footer elements */}
      <Footer />

      {/* AEL Assistant Companion System overlay and triggers */}
      <AelCompanion 
        onAdjustDuality={(val) => setDualityBalance(val)}
        onNavigateToSection={handleAelNavigate}
        onApplyPreset={handleAelApplyPreset}
        dualityBalance={dualityBalance}
      />

      {/* Floating Dynamic Island Navigation UI with Integrated Yin-Yang Duality */}
      <DynamicIslandNav 
        onSearch={handleSearchTrigger}
        onNavigate={handleAelNavigate}
        onOpenSellModal={() => setShowSellModal(true)}
        onOpenSynth={() => {
          setShowSynth(!showSynth);
          setTimeout(() => {
            const el = document.getElementById("synth-console-anchor");
            if (el) el.scrollIntoView({ behavior: "smooth" });
          }, 100);
        }}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        activeSection={activeSection}
        dualityBalance={dualityBalance}
        onAdjustDuality={(val) => setDualityBalance(val)}
        isYangLight={isYangLight}
        userProfile={userProfile}
        onOpenAuth={() => setShowAuthModal(true)}
        onSignOut={() => {
          localStorage.removeItem("aether_token");
          localStorage.removeItem("aether_user");
          setUserProfile(null);
          setSuccessToast("SESSION DISCONNECTED.");
          setTimeout(() => setSuccessToast(""), 4000);
        }}
      />

      {/* Interactive Action Toast Notifications Bar */}
      {successToast && (
        <div className="fixed bottom-24 right-6 z-150 animate-fade-in pointer-events-none">
          <div className="bg-white text-matte-black border border-mist-silver font-mono text-[10px] tracking-widest uppercase p-4 px-6 rounded-xl shadow-2xl flex items-center gap-3">
            <CircleDot className="w-4 h-4 text-green-500 animate-pulse" />
            <span>{successToast}</span>
          </div>
        </div>
      )}

      {/* Core Spec details Modal Overlay */}
      {activeAssetDetails && (
        <AssetModal 
          asset={activeAssetDetails}
          onClose={() => setActiveAssetDetails(null)}
          onDownload={handleDownloadSimulation}
          isDownloading={downloadingAssetId === activeAssetDetails.id}
          downloadStepText={downloadStepText}
        />
      )}

      {/* Sell/Upload spec Modal Overlay */}
      {showSellModal && (
        <SellModal 
          onClose={() => setShowSellModal(false)}
          onPublishAsset={handlePublishAssetSpec}
        />
      )}

      {/* Auth Modal Overlay */}
      {showAuthModal && (
        <AuthModal 
          onClose={() => setShowAuthModal(false)}
          onSuccess={(email, name) => {
            setUserProfile({ email, displayName: name });
            setShowAuthModal(false);
            setSuccessToast(`AUTHENTICATED AS ${name.toUpperCase()} ON ÆTHER.`);
            setTimeout(() => setSuccessToast(""), 4500);
          }}
          isYangLight={isYangLight}
        />
      )}

      {/* Premium Spatial Download Experience Modal Overlay */}
      {activeDownloadAsset && (
        <DownloadModal 
          asset={activeDownloadAsset}
          onClose={() => setActiveDownloadAsset(null)}
          isYangLight={isYangLight}
        />
      )}

    </div>
  );
}
