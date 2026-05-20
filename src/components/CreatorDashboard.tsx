import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  User, 
  Mail, 
  Award, 
  Download, 
  Plus, 
  Trash2, 
  Tag, 
  Globe, 
  Check, 
  FileText,
  TrendingUp,
  Sliders,
  Sparkles,
  Link2,
  Compass,
  Monitor,
  CheckCircle,
  Hash,
  Activity,
  UserCheck
} from "lucide-react";
import { DigitalAsset } from "../types";

interface CreatorDashboardProps {
  userProfile: { email: string; displayName: string };
  assets: DigitalAsset[];
  onDeleteAsset: (id: string) => void;
  onOpenSellModal: () => void;
  isYangLight?: boolean;
  onUpdateProfile?: (profile: { email: string; displayName: string }) => void;
}

export default function CreatorDashboard({
  userProfile,
  assets,
  onDeleteAsset,
  onOpenSellModal,
  isYangLight = false,
  onUpdateProfile
}: CreatorDashboardProps) {
  // Navigation tabs: "analytics" or "profile_fields"
  const [activeTab, setActiveTab] = useState<"analytics" | "profile_fields">("analytics");

  // Load profile variables from user info or storage fallback
  const [displayName, setDisplayName] = useState(userProfile.displayName || "creator");
  const [bioText, setBioText] = useState("");
  const [locationText, setLocationText] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [socialHandle, setSocialHandle] = useState("");
  const [selectedSpecialty, setSelectedSpecialty] = useState("Vibrant Cinema Mappings");
  const [selectedTools, setSelectedTools] = useState<string[]>([]);
  
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);

  // Initialize and load state from localStorage or default values
  useEffect(() => {
    const rawUser = localStorage.getItem("aether_user");
    if (rawUser) {
      try {
        const parsed = JSON.parse(rawUser);
        setDisplayName(parsed.displayName || userProfile.displayName || "creator");
        setBioText(parsed.bio || "monochome visualist & dynamic camera preset curator. focusing on silver halide and exposure density mappings.");
        setLocationText(parsed.location || "kyoto / berlin");
        setWebsiteUrl(parsed.website || "https://aether.net/creator");
        setSocialHandle(parsed.social || "@aether_curation");
        setSelectedSpecialty(parsed.specialty || "Vibrant Cinema Mappings");
        setSelectedTools(parsed.tools || ["Lightroom", "DaVinci Resolve"]);
      } catch (err) {
        console.error("Error loading user extended metadata:", err);
      }
    } else {
      setBioText("monochome visualist & dynamic camera preset curator. focusing on silver halide and exposure density mappings.");
      setLocationText("kyoto / berlin");
      setWebsiteUrl("https://aether.net/creator");
      setSocialHandle("@aether_curation");
      setSelectedTools(["Lightroom", "DaVinci Resolve"]);
    }
  }, [userProfile]);

  // Handle specialty click updates
  const handleToggleTool = (tool: string) => {
    if (selectedTools.includes(tool)) {
      setSelectedTools(prev => prev.filter(t => t !== tool));
    } else {
      setSelectedTools(prev => [...prev, tool]);
    }
  };

  // Filter products managed by this user
  const myAssets = assets.filter(
    (asset) => 
      asset.creator.toLowerCase().includes("you") || 
      asset.creator.toLowerCase() === userProfile.displayName.toLowerCase() ||
      asset.creator.toLowerCase() === displayName.toLowerCase() ||
      asset.id.startsWith("creator_asset_")
  );

  // Compute stats
  const totalUploaded = myAssets.length;
  const totalDownloads = myAssets.reduce((sum, item) => sum + (item.downloads || 0), 0);
  const premiumAssetsCount = myAssets.filter(item => !item.isFree).length;
  const freeAssetsCount = totalUploaded - premiumAssetsCount;

  // Save changes to database schema simulate
  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsUpdating(true);
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800));

    // Consolidate metadata bundle
    const updatedModel = {
      ...userProfile,
      displayName: displayName,
      bio: bioText,
      location: locationText,
      website: websiteUrl,
      social: socialHandle,
      specialty: selectedSpecialty,
      tools: selectedTools
    };

    // Store back into local storage sequence
    localStorage.setItem("aether_user", JSON.stringify(updatedModel));

    // Notify parent instance of key profile updates
    if (onUpdateProfile) {
      onUpdateProfile({
        email: userProfile.email,
        displayName: displayName
      });
    }

    setIsUpdating(false);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  const cardBg = isYangLight ? "bg-white border-[#D1CEBF]/45" : "bg-[#0D0D0D] border-[#1C1C1C]/65";
  const innerBg = isYangLight ? "bg-[#EBE7DD]/60" : "bg-[#050505]";
  const textColor = isYangLight ? "text-[#050505]" : "text-[#F3F1EB]";
  const secondaryText = isYangLight ? "text-[#7A7A7A]" : "text-[#7A7A7A]";
  const borderCol = isYangLight ? "border-[#D1CEBF]/35" : "border-[#1C1C1C]/60";
  const pillActiveBg = isYangLight ? "bg-[#050505] text-[#F3F1EB]" : "bg-[#F3F1EB] text-[#050505]";

  const specialtiesPool = [
    "Vibrant Cinema Mappings",
    "Analog Film Emulations",
    "Spatial LUTs & Curves",
    "Minimalist Creative Code",
    "Creative Direction E-Books",
    "Architectural Vectors & Geometry"
  ];

  const toolsPool = [
    "Lightroom",
    "DaVinci Resolve",
    "Premiere Pro",
    "Photoshop",
    "Capture One",
    "Figma",
    "Blender"
  ];

  return (
    <div className="w-full space-y-8 text-left" id="creator-workspace-dashboard">
      
      {/* Tab Switcher Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[#1C1C1C]/20 pb-4">
        <div>
          <span className="text-[10px] uppercase font-mono tracking-[0.25em] text-[#7A7A7A] block mb-1">
            authenticated workstation
          </span>
          <h2 className={`text-2xl font-display font-light tracking-tight ${textColor}`}>
            creator control panel
          </h2>
        </div>

        {/* Navigation Action Pills */}
        <div className={`p-1 rounded-full border ${borderCol} ${innerBg} flex gap-1`}>
          <button
            type="button"
            onClick={() => setActiveTab("analytics")}
            className={`px-4 py-1.5 rounded-full text-xs font-sans tracking-wide transition-all cursor-pointer ${
              activeTab === "analytics" 
                ? pillActiveBg
                : "text-[#7A7A7A] hover:text-[#B8B8B8]"
            }`}
          >
            distribution dashboard
          </button>
          
          <button
            type="button"
            onClick={() => setActiveTab("profile_fields")}
            className={`px-4 py-1.5 rounded-full text-xs font-sans tracking-wide transition-all cursor-pointer ${
              activeTab === "profile_fields" 
                ? pillActiveBg
                : "text-[#7A7A7A] hover:text-[#B8B8B8]"
            }`}
          >
            creator profile section
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        
        {/* TAB 1: Analytics & List Specs */}
        {activeTab === "analytics" && (
          <motion.div
            key="analytics-view"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="space-y-8"
          >
            {/* Quick Summary Card */}
            <div className={`p-6 sm:p-8 rounded-3xl border ${cardBg} transition-all relative overflow-hidden`}>
              <div className="absolute right-0 top-0 w-36 h-36 bg-[#F3F1EB]/3 rounded-full blur-3xl pointer-events-none" />
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
                <div className="flex items-center gap-4">
                  <div className={`w-14 h-14 rounded-full border ${borderCol} ${innerBg} flex items-center justify-center shrink-0 shadow-lg font-serif`}>
                    <User className="w-6 h-6 text-[#7A7A7A]" />
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h3 className={`text-xl font-display font-light tracking-wide lowercase ${textColor}`}>
                        {displayName}
                      </h3>
                      <span className={`px-2 py-0.5 rounded-full border ${borderCol} text-[8px] font-mono tracking-widest uppercase text-[#7A7A7A] flex items-center gap-1`}>
                        <Award className="w-2 text-yellow-500" />
                        <span>active nodes</span>
                      </span>
                    </div>
                    <p className="text-xs font-sans font-light text-[#7A7A7A] max-w-md leading-relaxed lowercase">
                      {bioText || "Add your biological description inside your creator profile settings."}
                    </p>
                    <div className="flex flex-wrap items-center gap-3 text-[10px] pr-2 pt-1 font-mono uppercase tracking-wider text-[#7A7A7A]/80">
                      <span className="flex items-center gap-1">
                        <Mail className="w-3 text-[#7A7A7A]/45" />
                        <span className="lowercase font-sans">{userProfile.email}</span>
                      </span>
                      {locationText && (
                        <span className="flex items-center gap-1">
                          <Globe className="w-3 text-[#7A7A7A]/45" />
                          <span className="lowercase font-sans">{locationText}</span>
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="shrink-0">
                  <button
                    type="button"
                    onClick={() => setActiveTab("profile_fields")}
                    className={`px-4 py-2 rounded-full border ${borderCol} hover:border-[#7A7A7A] font-sans text-xs transition-colors lowercase cursor-pointer ${textColor}`}
                  >
                    manage information
                  </button>
                </div>
              </div>
            </div>

            {/* Bento statistics panel info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              
              <div className={`p-6 rounded-3xl border ${cardBg} flex flex-col justify-between space-y-4`}>
                <div className="flex items-center justify-between text-[#7A7A7A]">
                  <span className="text-[10px] font-sans uppercase tracking-widest">specs published</span>
                  <FileText className="w-4 h-4 text-green-500/80" />
                </div>
                <div>
                  <h4 className={`text-4xl font-display font-light leading-none ${textColor}`}>{totalUploaded}</h4>
                  <p className="text-[10px] font-sans text-soft-ash mt-1 lowercase">live files in public active sequence</p>
                </div>
              </div>

              <div className={`p-6 rounded-3xl border ${cardBg} flex flex-col justify-between space-y-4`}>
                <div className="flex items-center justify-between text-[#7A7A7A]">
                  <span className="text-[10px] font-sans uppercase tracking-widest">downloads aggregate</span>
                  <Download className="w-4 h-4 text-blue-500/80" />
                </div>
                <div>
                  <h4 className={`text-4xl font-display font-light leading-none ${textColor}`}>{totalDownloads}</h4>
                  <p className="text-[10px] font-sans text-soft-ash mt-1 lowercase">file streaming telemetry metrics</p>
                </div>
              </div>

              <div className={`p-6 rounded-3xl border ${cardBg} flex flex-col justify-between space-y-4`}>
                <div className="flex items-center justify-between text-[#7A7A7A]">
                  <span className="text-[10px] font-sans uppercase tracking-widest">premium assets</span>
                  <TrendingUp className="w-4 h-4 text-yellow-500/80" />
                </div>
                <div>
                  <h4 className={`text-4xl font-display font-light leading-none ${textColor}`}>{premiumAssetsCount}</h4>
                  <p className="text-[10px] font-sans text-soft-ash mt-1 lowercase">commercial spec offerings</p>
                </div>
              </div>

              <div className={`p-6 rounded-3xl border ${cardBg} flex flex-col justify-between space-y-4`}>
                <div className="flex items-center justify-between text-[#7A7A7A]">
                  <span className="text-[10px] font-sans uppercase tracking-widest">free creative pool</span>
                  <Sparkles className="w-4 h-4 text-purple-500/80" />
                </div>
                <div>
                  <h4 className={`text-4xl font-display font-light leading-none ${textColor}`}>{freeAssetsCount}</h4>
                  <p className="text-[10px] font-sans text-soft-ash mt-1 lowercase">open source creative commons</p>
                </div>
              </div>

            </div>

            {/* Spec Distribution Table Console */}
            <div className={`p-6 sm:p-8 rounded-3xl border ${cardBg} space-y-6`}>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-[10px] uppercase font-sans tracking-[0.25em] text-[#7A7A7A] block mb-1">
                    distribution Console
                  </span>
                  <h3 className={`text-xl font-display font-light tracking-tight lowercase ${textColor}`}>
                    your creative specs archive
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={onOpenSellModal}
                  className="px-5 py-2.5 rounded-full bg-ivory text-black hover:bg-mist-silver font-sans text-xs font-medium tracking-wide flex items-center gap-1.5 self-start lowercase cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>upload new spec</span>
                </button>
              </div>

              {myAssets.length === 0 ? (
                <div className={`border border-dashed ${borderCol} rounded-2xl p-12 text-center text-soft-ash`}>
                  <p className="text-xs uppercase tracking-widest mb-1">no files published yet</p>
                  <p className="text-[11px] font-serif italic font-light text-[#7A7A7A]">Upload your first LUT, Preset, or E-Book to initialize your profile distribution metrics.</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs font-sans">
                    <thead>
                      <tr className={`border-b ${borderCol} text-[#7A7A7A] uppercase tracking-wider text-[10px] font-medium`}>
                        <th className="py-3 px-4">spec item name</th>
                        <th className="py-3 px-4">category</th>
                        <th className="py-3 px-4">format</th>
                        <th className="py-3 px-4 text-right">pricing model</th>
                        <th className="py-3 px-4 text-right font-semibold">download count</th>
                        <th className="py-3 px-4 text-center">management</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#1C1C1C]/30">
                      {myAssets.map((asset) => (
                        <tr 
                          key={asset.id} 
                          className={`hover:${innerBg} transition-colors group ${isYangLight ? 'hover:bg-[#EBE7DD]/30 text-[#050505]' : 'text-[#F3F1EB]'}`}
                        >
                          <td className="py-3.5 px-4 font-semibold">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-lg overflow-hidden shrink-0 border border-[#1C1C1C]/40">
                                <img 
                                  src={asset.image} 
                                  alt={asset.title} 
                                  className="w-full h-full object-cover grayscale"
                                  referrerPolicy="no-referrer"
                                />
                              </div>
                              <span className="font-semibold block">{asset.title}</span>
                            </div>
                          </td>
                          <td className="py-3.5 px-4 text-[#7A7A7A] lowercase font-light">
                            {asset.category}
                          </td>
                          <td className="py-3.5 px-4 font-mono text-[10px] text-[#7A7A7A] uppercase">
                            {asset.specs?.["file format"] || ".CUBE 3D"}
                          </td>
                          <td className="py-3.5 px-4 text-right font-medium">
                            {asset.price}
                          </td>
                          <td className="py-3.5 px-4 text-right font-mono">
                            <span className="inline-flex items-center gap-1.5 justify-end">
                              <Download className="w-3.5 h-3.5 text-[#7A7A7A]/60" />
                              <span className="font-semibold">{asset.downloads}</span>
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-center">
                            <button
                              type="button"
                              onClick={() => onDeleteAsset(asset.id)}
                              className="p-2 rounded-full hover:bg-red-950/20 text-[#7A7A7A] hover:text-red-400 opacity-60 group-hover:opacity-100 transition-all cursor-pointer"
                              title="Delete product from active sequence"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* TAB 2: Dedicated Interactive User Profile Settings */}
        {activeTab === "profile_fields" && (
          <motion.div
            key="profile-view"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-fade-in"
          >
            {/* LEFT SIDE: Dynamic Forms */}
            <form onSubmit={handleSaveProfile} className="col-span-1 lg:col-span-7 space-y-6">
              <div className={`p-6 sm:p-8 rounded-3xl border ${cardBg} space-y-6`}>
                <div className="border-b border-[#1C1C1C]/10 pb-4">
                  <h3 className={`text-lg font-display font-light lowercase ${textColor}`}>
                    creator properties metadata
                  </h3>
                  <p className="text-[11px] font-sans text-[#7A7A7A] mt-1 lowercase leading-relaxed">
                    configure the identities, geographical coordinates, and software selections that define your creative node across the ecosystem.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Display Name Input */}
                  <div className="space-y-1.5 text-left">
                    <label className="text-[9.5px] font-mono text-[#7A7A7A] uppercase tracking-wider block lowercase">
                      creator alias
                    </label>
                    <div className="relative">
                      <User className="w-3.5 h-3.5 absolute left-3.5 top-3.5 text-[#7A7A7A]" />
                      <input 
                        type="text"
                        value={displayName}
                        onChange={(e) => setDisplayName(e.target.value)}
                        placeholder="e.g. elia_workspace"
                        maxLength={25}
                        className={`w-full ${innerBg} border ${borderCol} rounded-xl pl-10 pr-4 py-3 text-xs focus:outline-none focus:border-[#7A7A7A] font-sans tracking-wide transition-colors ${textColor}`}
                        required
                      />
                    </div>
                  </div>

                  {/* Physical Location */}
                  <div className="space-y-1.5 text-left">
                    <label className="text-[9.5px] font-mono text-[#7A7A7A] uppercase tracking-wider block lowercase">
                      physical base
                    </label>
                    <div className="relative">
                      <Globe className="w-3.5 h-3.5 absolute left-3.5 top-3.5 text-[#7A7A7A]" />
                      <input 
                        type="text"
                        value={locationText}
                        onChange={(e) => setLocationText(e.target.value)}
                        placeholder="e.g. Milan / Tokyo"
                        className={`w-full ${innerBg} border ${borderCol} rounded-xl pl-10 pr-4 py-3 text-xs focus:outline-none focus:border-[#7A7A7A] font-sans tracking-wide transition-colors ${textColor}`}
                      />
                    </div>
                  </div>
                </div>

                {/* Email Address - View Only System ID */}
                <div className="space-y-1.5 text-left opacity-80">
                  <label className="text-[9.5px] font-mono text-[#7A7A7A] uppercase tracking-wider pl-1 font-medium flex items-center gap-1.5 justify-between">
                    <span>workspace email id (system lock)</span>
                    <span className="text-[8px] uppercase tracking-widest text-[#7A7A7A]/75">immutable</span>
                  </label>
                  <div className="relative">
                    <Mail className="w-3.5 h-3.5 absolute left-3.5 top-3.5 text-[#7A7A7A]/50" />
                    <input 
                      type="email"
                      value={userProfile.email}
                      disabled
                      className={`w-full bg-[#050505]/40 border ${borderCol} rounded-xl pl-10 pr-4 py-3 text-xs font-sans text-soft-ash/60 focus:outline-none cursor-not-allowed`}
                    />
                  </div>
                </div>

                {/* Portfolio Website and Social Coordinates */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Website link */}
                  <div className="space-y-1.5 text-left">
                    <label className="text-[9.5px] font-mono text-[#7A7A7A] uppercase tracking-wider block lowercase">
                      website / portfolio URL
                    </label>
                    <div className="relative">
                      <Link2 className="w-3.5 h-3.5 absolute left-3.5 top-3.5 text-[#7A7A7A]" />
                      <input 
                        type="url"
                        value={websiteUrl}
                        onChange={(e) => setWebsiteUrl(e.target.value)}
                        placeholder="e.g. https://domain.net"
                        className={`w-full ${innerBg} border ${borderCol} rounded-xl pl-10 pr-4 py-3 text-xs focus:outline-none focus:border-[#7A7A7A] font-sans tracking-wide transition-colors ${textColor}`}
                      />
                    </div>
                  </div>

                  {/* Social Axis */}
                  <div className="space-y-1.5 text-left">
                    <label className="text-[9.5px] font-mono text-[#7A7A7A] uppercase tracking-wider block lowercase">
                      social hub handle
                    </label>
                    <div className="relative">
                      <Hash className="w-3.5 h-3.5 absolute left-3.5 top-3.5 text-[#7A7A7A]" />
                      <input 
                        type="text"
                        value={socialHandle}
                        onChange={(e) => setSocialHandle(e.target.value)}
                        placeholder="e.g. @workspace_elia"
                        className={`w-full ${innerBg} border ${borderCol} rounded-xl pl-10 pr-4 py-3 text-xs focus:outline-none focus:border-[#7A7A7A] font-sans tracking-wide transition-colors ${textColor}`}
                      />
                    </div>
                  </div>
                </div>

                {/* Bio text area */}
                <div className="space-y-1.5 text-left">
                  <label className="text-[9.5px] font-mono text-[#7A7A7A] uppercase tracking-wider block lowercase">
                    biological description & ethos
                  </label>
                  <textarea 
                    value={bioText}
                    onChange={(e) => setBioText(e.target.value)}
                    rows={3}
                    maxLength={200}
                    placeholder="Describe your design focus, artistic intentions, or camera exposure mappings..."
                    className={`w-full ${innerBg} border ${borderCol} rounded-xl p-3 text-xs focus:outline-none focus:border-[#7A7A7A] font-sans leading-relaxed transition-colors ${textColor}`}
                  />
                  <span className="text-[8.5px] text-[#7A7A7A] flex justify-end">maximum 200 characters</span>
                </div>

                {/* Primary Curated Specialty (Dropdown selector) */}
                <div className="space-y-1.5 text-left">
                  <label className="text-[9.5px] font-mono text-[#7A7A7A] uppercase tracking-wider block lowercase">
                    primary creative specialty
                  </label>
                  <div className="relative">
                    <Compass className="w-3.5 h-3.5 absolute left-3.5 top-3.5 text-[#7A7A7A]" />
                    <select
                      value={selectedSpecialty}
                      onChange={(e) => setSelectedSpecialty(e.target.value)}
                      className={`w-full ${innerBg} border ${borderCol} rounded-xl pl-10 pr-4 py-3 text-xs focus:outline-none focus:border-[#7A7A7A] font-sans transition-colors ${textColor} appearance-none cursor-pointer`}
                    >
                      {specialtiesPool.map((spec) => (
                        <option key={spec} value={spec} className="bg-matte-black text-white">
                          {spec}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Software Suitcase (Selected Pill selectors) */}
                <div className="space-y-2 text-left">
                  <label className="text-[9.5px] font-mono text-[#7A7A7A] uppercase tracking-wider block lowercase">
                    software environment suite
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {toolsPool.map((tool) => {
                      const active = selectedTools.includes(tool);
                      return (
                        <button
                          key={tool}
                          type="button"
                          onClick={() => handleToggleTool(tool)}
                          className={`px-3 py-1.5 rounded-full border text-[10px] font-sans transition-all cursor-pointer ${
                            active 
                              ? pillActiveBg 
                              : `border-dashed ${borderCol} text-[#7A7A7A] hover:text-[#B8B8B8]`
                          }`}
                        >
                          <span className="flex items-center gap-1">
                            {active && <Check className="w-3 h-3" />}
                            <span>{tool.toLowerCase()}</span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Action buttons save properties bar */}
                <div className="pt-4 border-t border-[#1C1C1C]/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    disabled={isUpdating}
                    className="px-6 py-3 rounded-full bg-ivory text-black hover:bg-mist-silver font-sans text-xs font-semibold uppercase tracking-widest transition-all shadow-md flex items-center gap-2 cursor-pointer"
                  >
                    {isUpdating ? (
                      <>
                        <span className="w-3 h-3 rounded-full border border-dashed border-black animate-spin" />
                        <span>syncing...</span>
                      </>
                    ) : (
                      <>
                        <CheckCircle className="w-3.5 h-3.5 text-black" />
                        <span>apply changes</span>
                      </>
                    )}
                  </button>

                  {savedSuccess && (
                    <span className="text-[10.5px] text-green-500 font-sans tracking-wide lowercase flex items-center gap-1">
                      <Check className="w-3.5 h-3.5" />
                      <span>identity state synced successfully with local database node.</span>
                    </span>
                  )}
                </div>

              </div>
            </form>

            {/* RIGHT SIDE: Interactive Visual Portfolio Preview Badge */}
            <div className="col-span-1 lg:col-span-5 space-y-4">
              <span className="text-[10px] uppercase font-sans tracking-[0.25em] text-[#7A7A7A] block">
                live interactive portfolio badge
              </span>
              
              {/* Luxury Portfolio badge design with Yin-Yang awareness */}
              <div className={`p-6 sm:p-8 rounded-[2rem] border ${cardBg} transition-all duration-500 relative overflow-hidden flex flex-col justify-between aspect-[4/5] shadow-2xl`}>
                {/* Visual patterns on card backdrop */}
                <div className="absolute inset-0 bg-radial-gradient from-transparent to-black/10 pointer-events-none" />
                <div className="absolute right-[-10%] top-[-10%] w-60 h-60 rounded-full bg-[#7A7A7A]/3 blur-3xl" />
                <div className="absolute left-[-5%] bottom-[-5%] w-40 h-40 rounded-full bg-white/[0.01] border border-dashed border-white/5 animate-pulse duration-[8s]" />

                {/* Card Top Branding */}
                <div className="flex justify-between items-start z-10">
                  <div>
                    <span className="font-display text-[15px] font-light text-soft-ash uppercase tracking-widest block leading-none">
                      ÆTHER
                    </span>
                    <span className="text-[8px] uppercase tracking-[0.3em] text-[#7A7A7A]">
                      ecosystem node
                    </span>
                  </div>
                  <div className={`text-[9px] font-mono px-2 py-0.5 rounded-full border border-dashed ${borderCol} text-[#7A7A7A]`}>
                    ID: 2026_N7
                  </div>
                </div>

                {/* Card Middle Creator Showcase */}
                <div className="space-y-4 z-10 py-6">
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-full border ${borderCol} ${innerBg} flex items-center justify-center`}>
                      <User className="w-5 h-5 text-soft-ash" />
                    </div>
                    <div>
                      <h4 className={`text-xl font-display font-light leading-normal tracking-wide lowercase ${textColor}`}>
                        {displayName || "anonymous"}
                      </h4>
                      <p className="text-[10px] text-yellow-500 tracking-wider flex items-center gap-1 uppercase font-semibold">
                        <Award className="w-3 h-3" />
                        <span>{selectedSpecialty || "Curator Node"}</span>
                      </p>
                    </div>
                  </div>

                  <p className="text-xs font-sans font-light text-[#7A7A7A]/90 italic font-serif leading-relaxed lowercase">
                    "{bioText || "Add your biological description or focus to see it reflected in this interactive space portfolio badge."}"
                  </p>

                  {/* Software selected list */}
                  {selectedTools.length > 0 && (
                    <div className="space-y-1.5 pt-2">
                      <span className="text-[8px] uppercase font-mono tracking-widest text-[#7A7A7A] block">active suite</span>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedTools.map((t) => (
                          <span 
                            key={t} 
                            className={`px-2 py-0.5 rounded text-[8px] font-mono uppercase bg-[#1C1C1C]/40 border ${borderCol} text-[#B8B8B8]`}
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Card Bottom Links & Coordinates */}
                <div className="border-t border-[#1C1C1C]/10 pt-4 space-y-2 z-10">
                  <div className="flex justify-between items-center text-[9px] font-mono uppercase text-[#7A7A7A]">
                    <span className="flex items-center gap-1 lowercase font-sans">
                      <Globe className="w-3 h-3 text-[#7A7A7A]/60" />
                      <span>{locationText || "Uncharted Base"}</span>
                    </span>
                    <span className="font-sans lowercase text-right flex items-center gap-1">
                      <Mail className="w-3 h-3 text-[#7A7A7A]/60" />
                      <span>{userProfile.email}</span>
                    </span>
                  </div>

                  {/* External handles link */}
                  <div className="flex justify-between items-center pt-1 text-[9px] text-soft-ash/70 font-sans italic border-t border-dashed border-[#1C1C1C]/5">
                    {websiteUrl ? (
                      <span className="flex items-center gap-1 text-[8px] hover:text-white transition-colors cursor-pointer lowercase">
                        <Link2 className="w-3 h-3" />
                        <span>{websiteUrl.replace("https://", "")}</span>
                      </span>
                    ) : (
                      <span className="text-[#7A7A7A]/60 font-mono tracking-widest uppercase text-[8px]">no_portfolio</span>
                    )}

                    {socialHandle && (
                      <span className="text-[8.5px] font-mono lowercase">
                        {socialHandle}
                      </span>
                    )}
                  </div>
                </div>

              </div>
            </div>

          </motion.div>
        )}

      </AnimatePresence>

    </div>
  );
}
