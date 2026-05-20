import React, { useState } from "react";
import { Copy, Check, Sparkles } from "lucide-react";
import { SyntheticPreset, DigitalAsset } from "../types";

interface PresetSynthProps {
  onInjectAsset: (asset: DigitalAsset) => void;
  onClose: () => void;
}

export default function PresetSynth({ onInjectAsset, onClose }: PresetSynthProps) {
  const [keyword, setKeyword] = useState("");
  const [styleMedium, setStyleMedium] = useState("16mm Silver Emulsion Halide");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<SyntheticPreset | null>(null);
  const [copiedText, setCopiedText] = useState(false);

  const handleSynthesize = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!keyword.trim()) return;

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const res = await fetch("/api/synthesize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mood: keyword, style: styleMedium }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Ael synthesizer experienced an interruption.");
      }
      setResult(data.preset);
    } catch (err: any) {
      setError(err.message || "Synthesis offline. Configure your GEMINI_API_KEY inside the dashboard settings.");
    } finally {
      setLoading(false);
    }
  };

  const copyPromptToClipboard = () => {
    if (!result) return;
    navigator.clipboard.writeText(result.midjourneyPrompt);
    setCopiedText(true);
    setTimeout(() => setCopiedText(false), 2000);
  };

  const handleExportToMainGrid = () => {
    if (!result) return;

    const exportableAsset: DigitalAsset = {
      id: `synth_asset_${Date.now()}`,
      title: result.title.toLowerCase(),
      creator: "ael companion",
      category: "Presets",
      price: "Free",
      isFree: true,
      downloads: 1,
      image: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?q=80&w=1200",
      beforeImage: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?q=80&w=1200",
      description: result.vibeDescription,
      specs: {
        Format: ".XMP Preset Profile",
        ISO: result.cameraSettings.iso,
        Aperture: result.cameraSettings.aperture,
        Shutter: result.cameraSettings.shutter,
        Kelvin: result.cameraSettings.kelvin,
        "Color Contrast": result.lutFormula.contrast,
        Shadows: result.lutFormula.shadowTint,
        Highlights: result.lutFormula.highlightTint,
        "Silver Grain": result.lutFormula.grain
      }
    };

    onInjectAsset(exportableAsset);
    onClose();
  };

  return (
    <div id="synth-console" className="bg-[#0D0D0D] border-y border-[#1C1C1C]/40 py-16 px-6 shadow-2xl relative overflow-hidden transition-all duration-700">
      
      {/* Background Soft Ambient Elements */}
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-[#F3F1EB] rounded-full blur-[180px] opacity-[0.02] pointer-events-none" />

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start relative z-10 text-left">
        
        {/* Left Side: Parameters Form */}
        <div className="lg:col-span-5 space-y-6">
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#7A7A7A] font-sans font-medium">ai synthesis</span>
          </div>

          <h2 className="text-3xl font-display font-light text-[#F3F1EB] tracking-tight lowercase">
            color field synthesis
          </h2>
          
          <p className="text-xs sm:text-sm text-[#B8B8B8] leading-relaxed font-sans font-light">
            create a bespoke light-handling formula by naming a mood, geographic atmosphere, or sensory state. static nodes will translate these aesthetics into clean creative grading presets.
          </p>

          <form onSubmit={handleSynthesize} className="space-y-6 pt-4">
            <div>
              <label className="block text-[10px] uppercase tracking-wider text-[#7A7A7A] mb-2 font-sans font-medium">
                sensory description / mood
              </label>
              <input
                type="text"
                required
                placeholder="e.g. stark kyoto wind"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                className="w-full bg-[#050505] border border-[#1C1C1C] rounded-xl text-xs px-4 py-3 text-white placeholder-[#7A7A7A] focus:outline-none focus:border-[#7A7A7A] font-sans transition-all lowercase"
                id="synth-keyword-box"
              />
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-wider text-[#7A7A7A] mb-2 font-sans font-medium">
                photographic medium
              </label>
              <select
                value={styleMedium}
                onChange={(e) => setStyleMedium(e.target.value)}
                className="w-full bg-[#050505] border border-[#1C1C1C] rounded-xl text-xs px-4 py-3 text-white focus:outline-none focus:border-[#7A7A7A] font-sans transition-all lowercase"
                id="synth-style-medium"
              >
                <option value="16mm Silver Emulsion Halide">16mm Silver Emulsion Halide</option>
                <option value="Orthochromatic High Contrast Gloss">Orthochromatic High Contrast Gloss</option>
                <option value="Neutral Low contrast Charcoal">Neutral Low contrast Charcoal</option>
                <option value="Silent Cinema Nitrate Glow">Silent Cinema Nitrate Glow</option>
              </select>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 bg-ivory text-matte-black hover:bg-mist-silver font-semibold uppercase tracking-widest text-xs transition-all duration-300 rounded-full flex items-center justify-center gap-2 cursor-pointer"
              id="synthesize-button"
            >
              {loading ? (
                <>
                  <div className="w-3.5 h-3.5 border-2 border-matte-black border-t-transparent rounded-full animate-spin" />
                  <span>synthesizing...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-[#050505]" />
                  <span>engage synthesis</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Right Side: Simple elegant specifications card */}
        <div className="lg:col-span-7 w-full">
          <div className="bg-[#050505] border border-[#1C1C1C]/65 rounded-3xl p-6 md:p-8 min-h-[400px] flex flex-col justify-between relative shadow-2xl">
            
            <div className="absolute top-4 right-4 text-[9px] flex items-center gap-2 font-sans font-light">
              <span className={`w-1.5 h-1.5 rounded-full ${loading ? 'bg-orange-500 animate-pulse' : result ? 'bg-green-500' : 'bg-[#1C1C1C]'}`} />
              <span className="text-[#555] lowercase">{loading ? 'creating custom vectors' : result ? 'synthesis stable' : 'ready'}</span>
            </div>

            {loading && (
              <div className="flex flex-col gap-3 justify-center items-center py-20 text-[#7A7A7A]">
                <div className="w-8 h-8 rounded-full border-2 border-slate-700 border-t-white animate-spin mb-2" />
                <p className="text-[10px] tracking-widest uppercase font-sans font-medium">rendering silver curves...</p>
              </div>
            )}

            {!loading && !result && !error && (
              <div className="flex flex-col justify-center items-center py-12 text-[#7A7A7A] text-center max-w-sm mx-auto space-y-4">
                <p className="text-[11px] uppercase tracking-widest font-sans font-semibold">system pending</p>
                <p className="text-xs font-serif font-light italic text-[#7A7A7A] leading-relaxed">
                  input cinematic attributes in the left parameter list. ael will translate emotional traits into tactile light-recording parameters.
                </p>
              </div>
            )}

            {error && (
              <div className="text-red-400 py-12 flex flex-col gap-3 justify-center items-center text-center max-w-md mx-auto">
                <p className="text-[11.5px] uppercase tracking-widest font-semibold text-red-500">synthesis status error</p>
                <p className="text-xs font-sans text-[#7A7A7A] leading-relaxed">{error}</p>
              </div>
            )}

            {result && !loading && (
              <div className="text-soft-ash space-y-6 animate-fade-in text-left">
                
                <div className="border-b border-[#1C1C1C]/40 pb-4">
                  <div className="text-[13px] text-[#F3F1EB] font-sans font-medium lowercase">
                    spec: {result.title}
                  </div>
                  <p className="text-xs mt-1 text-[#B8B8B8] font-serif font-light leading-relaxed italic pr-6 pb-2">
                    "{result.vibeDescription}"
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 py-2">
                  <div className="space-y-2">
                    <span className="text-[10px] text-[#F3F1EB] block font-semibold border-b border-[#1C1C1C]/50 pb-1.5 font-sans lowercase">
                      camera bias
                    </span>
                    <ul className="text-[11px] space-y-1.5 bg-[#0D0D0D] p-4 rounded-2xl border border-[#1C1C1C]/40 font-mono text-[#7A7A7A]">
                      <li>target iso: <span className="text-white font-sans font-light">{result.cameraSettings.iso}</span></li>
                      <li>aperture: <span className="text-white font-sans font-light">{result.cameraSettings.aperture}</span></li>
                      <li>shutter: <span className="text-white font-sans font-light">{result.cameraSettings.shutter}</span></li>
                      <li>kelvin: <span className="text-white font-sans font-light">{result.cameraSettings.kelvin}</span></li>
                    </ul>
                  </div>

                  <div className="space-y-2">
                    <span className="text-[10px] text-[#F3F1EB] block font-semibold border-b border-[#1C1C1C]/50 pb-1.5 font-sans lowercase">
                      emulsion specs
                    </span>
                    <ul className="text-[11px] space-y-1.5 bg-[#0D0D0D] p-4 rounded-2xl border border-[#1C1C1C]/40 font-mono text-[#7A7A7A]">
                      <li>contrast: <span className="text-white font-sans font-light">{result.lutFormula.contrast}</span></li>
                      <li>shadow tint: <span className="text-white font-sans font-light">{result.lutFormula.shadowTint}</span></li>
                      <li>highlight code: <span className="text-white font-sans font-light">{result.lutFormula.highlightTint}</span></li>
                      <li>silver grain: <span className="text-white font-sans font-light">{result.lutFormula.grain}</span></li>
                    </ul>
                  </div>
                </div>

                <div className="space-y-2">
                  <span className="text-[10px] text-[#F3F1EB] block font-semibold border-b border-[#1C1C1C]/50 pb-1.5 font-sans lowercase">
                    creative prompt index
                  </span>
                  <div className="bg-[#0D0D0D] border border-[#1C1C1C]/50 p-4 rounded-2xl flex items-start justify-between gap-4">
                    <p className="text-[11.5px] text-[#B8B8B8] leading-relaxed font-sans font-light italic">
                      "{result.midjourneyPrompt}"
                    </p>
                    <button
                      onClick={copyPromptToClipboard}
                      className="p-1.5 text-soft-ash hover:text-white transition-colors cursor-pointer shrink-0"
                      title="copy prompt text"
                    >
                      {copiedText ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div className="pt-6 border-t border-[#1C1C1C]/40 flex items-center justify-between gap-4">
                  <span className="text-[10px] text-[#555] font-mono lowercase">ready for distribution</span>
                  <button
                    onClick={handleExportToMainGrid}
                    className="px-5 py-2.5 bg-ivory text-black hover:bg-mist-silver text-[11px] font-sans font-medium rounded-full transition-all cursor-pointer"
                    id="export-asset-btn"
                  >
                    export to public archive
                  </button>
                </div>

              </div>
            )}

          </div>
        </div>

      </div>

    </div>
  );
}
