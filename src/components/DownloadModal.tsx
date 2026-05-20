import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  X, 
  Check, 
  ArrowDownToLine
} from "lucide-react";
import { DigitalAsset } from "../types";

interface DownloadModalProps {
  asset: DigitalAsset;
  onClose: () => void;
  isYangLight?: boolean;
}

export default function DownloadModal({ asset, onClose, isYangLight = false }: DownloadModalProps) {
  const [downloadProgress, setDownloadProgress] = useState(0);
  const [buttonStatus, setButtonStatus] = useState<"loading" | "success" | "error">("loading");
  const [stageText, setStageText] = useState("checking user authenticity…");
  const [secureUrl, setSecureUrl] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    let progressTimer: NodeJS.Timeout;
    let currentProgress = 0;

    // Start progress feedback loop up to 80% to indicate request state
    const runProgressAnimate = () => {
      progressTimer = setInterval(() => {
        if (currentProgress < 80) {
          currentProgress += Math.floor(Math.random() * 6) + 4;
          if (active) setDownloadProgress(Math.min(currentProgress, 80));
        }
      }, 120);
    };

    const processDownloadVerification = async () => {
      try {
        const token = localStorage.getItem("aether_token");
        if (!token) {
          if (active) {
            setButtonStatus("error");
            setStageText("verification required.");
          }
          return;
        }

        runProgressAnimate();

        // 1. Backend matches user login
        // 2. Determines free or premium status
        // 3. Generates secure single-use stream url
        const response = await fetch(`/downloads/${asset.id}`, {
          method: "POST",
          headers: {
            "Authorization": `Bearer ${token}`
          }
        });

        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));
          throw new Error(errorData.error || "Failed to authorize session.");
        }

        const data = await response.json();
        
        // Fast-forward to 100 once URL is retrieved
        clearInterval(progressTimer);
        let completeVal = currentProgress;
        const completionInterval = setInterval(() => {
          completeVal += 15;
          if (completeVal >= 100) {
            completeVal = 100;
            clearInterval(completionInterval);
            if (active) {
              setDownloadProgress(100);
              setSecureUrl(data.secure_url);
              setButtonStatus("success");
              setStageText("Your archive is ready.");
            }
          } else {
            if (active) setDownloadProgress(completeVal);
          }
        }, 20);

      } catch (err: any) {
        clearInterval(progressTimer);
        console.error("Verification error:", err);
        if (active) {
          setButtonStatus("error");
          setStageText(err.message || "access verification aborted.");
        }
      }
    };

    processDownloadVerification();

    return () => {
      active = false;
      clearInterval(progressTimer);
    };
  }, [asset]);

  const handlePhysicalDownload = async () => {
    if (!secureUrl) {
      alert("No secure download stream is ready.");
      return;
    }

    try {
      setStageText("extracting secure stream…");
      
      const response = await fetch(secureUrl);

      if (!response.ok) {
        throw new Error("Authorized stream expired or is invalid.");
      }

      // Live download representation
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const tempLink = document.createElement("a");
      tempLink.href = url;
      tempLink.setAttribute("download", `${asset.title.toLowerCase().replace(/\s+/g, "_")}_aether_creative_manifest.txt`);
      document.body.appendChild(tempLink);
      tempLink.click();
      document.body.removeChild(tempLink);
      
      setStageText("archive exported fully.");
    } catch (err: any) {
      console.error("Download failed:", err);
      alert(err.message || "Authorized session error. Please try again.");
    }
  };

  return (
    <div className="fixed inset-0 z-160 flex items-center justify-center p-4">
      
      {/* Background Dark Overlay with soft blur */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-[#050505]/80 backdrop-blur-xl cursor-pointer"
        id="download-backdrop-trigger"
      />

      {/* Floating Centered Premium Download Experience Modal Panel */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.98, y: 15 }}
        transition={{ type: "spring", stiffness: 350, damping: 28 }}
        className="relative w-full max-w-[400px] bg-[#0D0D0D] border border-[#1C1C1C]/65 rounded-3xl shadow-[0_32px_90px_rgba(0,0,0,0.95)] p-8 z-10 select-none text-left"
        id="download-lux-modal"
      >
        
        {/* Close Button Trigger */}
        <button 
          onClick={onClose}
          className="absolute top-5 right-5 p-1.5 rounded-full bg-[#1C1C1C]/40 hover:bg-[#1C1C1C]/80 text-[#7A7A7A] hover:text-[#F3F1EB] transition-colors cursor-pointer"
          aria-label="Dismiss download gate screen"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Product Spec Card Preview Element */}
        <div className="flex gap-4 p-4 rounded-2xl bg-[#050505] border border-[#1C1C1C]/40 mb-6 text-left">
          <div className="w-14 h-14 rounded-xl overflow-hidden border border-[#1C1C1C] bg-[#0D0D0D] shrink-0 grayscale">
            <img 
              src={asset.image} 
              alt={asset.title} 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="flex-grow min-w-0 flex flex-col justify-center">
            <span className="text-[10px] font-sans text-[#7A7A7A] uppercase tracking-wide block mb-0.5 lowercase">
              {asset.category.toLowerCase()} spec
            </span>
            <h4 className="text-[13px] font-sans text-[#F3F1EB] tracking-wide font-medium truncate lowercase leading-tight">
              {asset.title}
            </h4>
            <span className="text-[10px] text-[#7A7A7A] font-sans font-light block mt-0.5">
              by {asset.creator}
            </span>
          </div>
        </div>

        {/* Center state progress and AEL Assistant segment block */}
        <div className="text-center py-4 mb-6 relative">
          
          <div className="relative w-16 h-16 mx-auto mb-6 flex items-center justify-center">
            
            {/* Ambient Breathing ring */}
            <motion.div 
              animate={{ scale: [1, 1.12, 1] }}
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
              className="absolute inset-[2px] rounded-full border border-[#1C1C1C]/60 opacity-30"
            />

            {/* Circular progress overlay */}
            <svg className="w-full h-full transform -rotate-90">
              <circle 
                cx="32" 
                cy="32" 
                r="28" 
                className="stroke-[#1C1C1C]/60" 
                strokeWidth="1.5" 
                fill="transparent" 
              />
              <motion.circle 
                cx="32" 
                cy="32" 
                r="28" 
                className="stroke-[#F3F1EB]" 
                strokeWidth="1.5" 
                fill="transparent" 
                strokeDasharray={`${2 * Math.PI * 28}`}
                strokeDashoffset={`${2 * Math.PI * 28 * (1 - downloadProgress / 100)}`}
                transition={{ duration: 0.15 }}
              />
            </svg>

            <div className="absolute inset-0 flex items-center justify-center font-sans text-[10.5px] text-[#F3F1EB]">
              {buttonStatus === "success" ? (
                <Check className="w-5 h-5 text-green-400" />
              ) : (
                <span>{downloadProgress}%</span>
              )}
            </div>
          </div>

          <div className="text-center h-6 mb-2">
            <span className="text-[12px] font-sans uppercase tracking-widest text-[#F3F1EB] font-medium block lowercase">
              {stageText}
            </span>
          </div>

          <p className="max-w-[300px] mx-auto text-[11px] font-serif font-light italic text-[#7A7A7A] leading-relaxed text-center">
            {buttonStatus === "success" 
              ? "Your digital archive package is fully assembled." 
              : "Syncing creator asset blocks from the aether cloud repository..."}
          </p>

        </div>

        {/* Subtle Ambient AEL Observer Integration Helper Bubble */}
        <div className="bg-[#050505] rounded-2xl p-4 border border-[#1C1C1C]/50 mb-6 flex items-center gap-4 text-left">
          
          {/* Miniature portrait */}
          <div className="w-10 h-10 rounded-full overflow-hidden border border-[#1C1C1C] bg-[#0C0C0C] shrink-0">
            <img 
              src="/src/assets/images/ael_system_observer_main_1779266849341.png" 
              alt="AEL Mini Portrait" 
              className="w-full h-full object-cover brightness-105"
              referrerPolicy="no-referrer"
            />
          </div>

          <div className="flex-1 min-w-0">
            <span className="text-[10px] font-sans text-[#7A7A7A] uppercase tracking-wide block lowercase">
              ael ambient assistance
            </span>
            <p className="text-[12.5px] font-serif font-light text-[#B8B8B8] italic leading-relaxed mt-0.5">
              {buttonStatus === "success" 
                ? "“AEL prepared your files.”" 
                : "“Preparing package sectors. Sit tight.”"}
            </p>
          </div>
        </div>

        {/* Action button states - POPPINS */}
        <div className="space-y-3">
          {buttonStatus === "success" ? (
            <motion.button
              type="button"
              initial={{ scale: 0.98 }}
              animate={{ scale: 1 }}
              onClick={handlePhysicalDownload}
              className="w-full py-3.5 rounded-full bg-[#F3F1EB] hover:bg-[#B8B8B8] text-black text-[11px] font-sans font-semibold tracking-widest transition-all flex items-center justify-center gap-2 lowercase hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
            >
              <ArrowDownToLine className="w-4 h-4 text-black" />
              <span>download workspace archive (zip)</span>
            </motion.button>
          ) : (
            <button
              disabled
              className="w-full py-3.5 rounded-full bg-[#1C1C1C]/40 text-[#7A7A7A] text-[11px] font-sans font-medium tracking-widest uppercase cursor-not-allowed text-center lowercase"
            >
              Preparing archive package…
            </button>
          )}
        </div>

      </motion.div>
    </div>
  );
}
