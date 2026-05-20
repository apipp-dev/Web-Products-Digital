import React, { useState } from "react";
import { X, Upload } from "lucide-react";
import { DigitalAsset } from "../types";

interface SellModalProps {
  onClose: () => void;
  onPublishAsset: (asset: DigitalAsset) => void;
}

export default function SellModal({ onClose, onPublishAsset }: SellModalProps) {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<"LUTs" | "Presets" | "Templates" | "Motion" | "AI Prompts" | "E-Books">("LUTs");
  const [price, setPrice] = useState("Free");
  const [format, setFormat] = useState(".CUBE 3D");
  const [specsLog, setSpecsLog] = useState("s-log3 / log-c / f-log");
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState("");

  const [uploadPercent, setUploadPercent] = useState<number | null>(null);
  const [uploadStatus, setUploadStatus] = useState("");

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    setUploadPercent(0);
    setUploadStatus("connecting to archive workspace…");

    try {
      const activeCoverImage = imageUrl.trim() || "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200";
      
      setUploadPercent(30);
      setUploadStatus("verifying specifications…");

      const response = await fetch("/products/upload", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          title,
          category,
          price,
          image: activeCoverImage,
          description: description || "Custom creative profile tailored specifically to bring immaculate monochrome focus layers.",
          specs_log: specsLog,
          file_format: format
        })
      });

      if (!response.ok) {
        throw new Error("Failed to post digital asset manifest to host workspace.");
      }

      const uploadedAsset = await response.json();

      setUploadPercent(75);
      setUploadStatus("packaging digital assets…");

      setTimeout(() => {
        setUploadPercent(100);
        setUploadStatus("publishing to the main space…");

        setTimeout(() => {
          onPublishAsset(uploadedAsset);
          setUploadPercent(null);
          onClose();
        }, 500);
      }, 500);

    } catch (err: any) {
      console.error("Asset publishing error:", err);
      alert(err.message || "An error occurred during submission. Verify connectivity.");
      setUploadPercent(null);
    }
  };

  const handleRandomizePlaceholder = () => {
    const images = [
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=600",
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=600",
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=600",
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=600"
    ];
    setImageUrl(images[Math.floor(Math.random() * images.length)]);
  };

  return (
    <div className="fixed inset-0 z-150 flex items-center justify-center p-4 md:p-6 bg-matte-black/85 backdrop-blur-xl animate-fade-in text-left">
      
      {/* Container form modal */}
      <div 
        className="relative w-full max-w-lg bg-[#0D0D0D] border border-[#1C1C1C]/65 rounded-3xl p-6 md:p-8 shadow-2xl overflow-y-auto max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Close command */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-1.5 rounded-full bg-black/60 border border-[#1C1C1C]/40 text-[#7A7A7A] hover:text-[#F3F1EB] transition-colors cursor-pointer"
          type="button"
          aria-label="Close form modal"
        >
          <X className="w-4 h-4" />
        </button>

        <span className="text-[10px] uppercase font-sans tracking-[0.25em] text-[#7A7A7A] block mb-1">
          archive directory submission
        </span>
        <h3 className="text-2xl font-display font-light text-white tracking-tight mb-6 lowercase">
          publish your spec
        </h3>

        {/* Upload Processing overlay state */}
        {uploadPercent !== null ? (
          <div className="py-16 flex flex-col items-center justify-center text-center space-y-6">
            <div className="w-10 h-10 border-2 border-slate-700 border-t-white rounded-full animate-spin" />
            
            <div className="space-y-1">
              <span className="text-[10px] uppercase tracking-wider text-[#7A7A7A] block lowercase">uploading stage progress: {uploadPercent}%</span>
              <p className="text-xs text-white tracking-wide font-medium lowercase font-sans">{uploadStatus}</p>
            </div>
            
            <div className="w-full max-w-xs h-[2px] bg-[#1C1C1C] rounded-full overflow-hidden">
              <div 
                className="h-full bg-white transition-all duration-300"
                style={{ width: `${uploadPercent}%` }}
              />
            </div>
          </div>
        ) : (
          <form onSubmit={handleFormSubmit} className="space-y-5">
            
            {/* Asset Title */}
            <div>
              <label className="block text-[10px] font-sans tracking-wide text-[#7A7A7A] uppercase mb-2 lowercase font-medium">
                asset name *
              </label>
              <input
                type="text"
                required
                maxLength={45}
                placeholder="e.g. cold kyoto silver"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-[#050505] border border-[#1C1C1C] rounded-xl text-xs px-4 py-3 text-white placeholder-[#7A7A7A]/60 focus:outline-none focus:border-[#7A7A7A] font-sans lowercase transition-all"
                id="sell-title-box"
              />
            </div>

            {/* Grid of Category and price */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-sans tracking-wide text-[#7A7A7A] uppercase mb-2 lowercase font-medium">
                  asset category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as any)}
                  className="w-full bg-[#050505] border border-[#1C1C1C] rounded-xl text-xs px-4 py-3 text-[#F3F1EB] focus:outline-none focus:border-[#7A7A7A] font-sans lowercase transition-all cursor-pointer"
                  id="sell-category-select"
                >
                  <option value="LUTs">luts</option>
                  <option value="Presets">presets</option>
                  <option value="Templates">templates</option>
                  <option value="Motion">motion graphics</option>
                  <option value="AI Prompts">ai prompts</option>
                  <option value="E-Books">e-books</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-sans tracking-wide text-[#7A7A7A] uppercase mb-2 lowercase font-medium">
                  pricing spec
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Free, $19, $39"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  className="w-full bg-[#050505] border border-[#1C1C1C] rounded-xl text-xs px-4 py-3 text-white placeholder-[#7A7A7A]/60 focus:outline-none focus:border-[#7A7A7A] font-sans lowercase transition-all"
                  id="sell-price-box"
                />
              </div>
            </div>

            {/* Grid of Format and Log Profile support */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-sans tracking-wide text-[#7A7A7A] uppercase mb-2 lowercase font-medium">
                  file format
                </label>
                <input
                  type="text"
                  placeholder="e.g. .CUBE 3D"
                  value={format}
                  onChange={(e) => setFormat(e.target.value)}
                  className="w-full bg-[#050505] border border-[#1C1C1C] rounded-xl text-xs px-4 py-3 text-white placeholder-[#7A7A7A]/60 focus:outline-none focus:border-[#7A7A7A] font-sans lowercase transition-all"
                />
              </div>

              <div>
                <label className="block text-[10px] font-sans tracking-wide text-[#7A7A7A] uppercase mb-2 lowercase font-medium">
                  log profiles compatibility
                </label>
                <input
                  type="text"
                  placeholder="e.g. s-log3 / log-c"
                  value={specsLog}
                  onChange={(e) => setSpecsLog(e.target.value)}
                  className="w-full bg-[#050505] border border-[#1C1C1C] rounded-xl text-xs px-4 py-3 text-white placeholder-[#7A7A7A]/60 focus:outline-none focus:border-[#7A7A7A] font-sans lowercase transition-all"
                />
              </div>
            </div>

            {/* Preview image and custom URL trigger */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-[10px] font-sans text-[#7A7A7A] lowercase font-medium">
                  cover image url
                </label>
                <button
                  type="button"
                  onClick={handleRandomizePlaceholder}
                  className="text-[10px] font-sans text-white hover:underline lowercase cursor-pointer"
                >
                  randomize cover
                </button>
              </div>
              <input
                type="url"
                placeholder="https://images.unsplash.com/..."
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                className="w-full bg-[#050505] border border-[#1C1C1C] rounded-xl text-xs px-4 py-3 text-white placeholder-[#7A7A7A]/60 focus:outline-none focus:border-[#7A7A7A] transition-all"
                id="sell-cover-url"
              />
            </div>

            {/* Description list area field */}
            <div>
              <label className="block text-[10px] font-sans tracking-wide text-[#7A7A7A] uppercase mb-2 lowercase font-medium">
                description brief
              </label>
              <textarea
                placeholder="describe the cinematic tone..."
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full bg-[#050505] border border-[#1C1C1C] rounded-xl text-xs p-4 text-white placeholder-[#7A7A7A]/60 focus:outline-none focus:border-[#7A7A7A] font-sans font-light transition-all lowercase"
                id="sell-description-box"
              />
            </div>

            <div className="pt-2 flex gap-4">
              <button
                type="button"
                className="flex-1 py-3 border border-[#1C1C1C] hover:border-[#7A7A7A] text-white text-xs uppercase tracking-widest font-sans rounded-full text-center transition-all duration-300 lowercase cursor-pointer"
                onClick={onClose}
              >
                cancel
              </button>
              <button
                type="submit"
                className="flex-1 py-3 bg-ivory text-black hover:bg-mist-silver text-xs font-bold uppercase tracking-widest rounded-full text-center transition-all duration-300 lowercase cursor-pointer"
                id="submit-asset-form-btn"
              >
                publish spec
              </button>
            </div>

          </form>
        )}

      </div>

    </div>
  );
}
