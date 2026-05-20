import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  X, 
  Mail, 
  Lock, 
  ArrowRight, 
  Chrome, 
  Apple, 
  MessageSquare
} from "lucide-react";

interface AuthModalProps {
  onClose: () => void;
  onSuccess: (email: string, displayName: string) => void;
  isYangLight?: boolean;
}

export default function AuthModal({ onClose, onSuccess, isYangLight = false }: AuthModalProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSignUp, setIsSignUp] = useState(false);
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState<"form" | "verifying" | "welcome">("form");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSocialLogin = async (platform: string) => {
    setLoading(true);
    setStep("verifying");
    setErrorMessage("");
    
    try {
      const socialEmail = `${platform.toLowerCase()}@aether.net`;
      const socialPassword = `social_secret_pass_phrase_${platform}`;
      
      // Let's first check if registration or login is needed for social mock profiles
      let response = await fetch("/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: socialEmail, password: socialPassword })
      });
      
      let data = await response.json();
      if (!response.ok) {
        response = await fetch("/auth/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ 
            email: socialEmail, 
            password: socialPassword, 
            displayName: `${platform} Creator` 
          })
        });
        data = await response.json();
      }
      
      if (!response.ok) {
        throw new Error(data.error || "Social authentication syncing aborted by host.");
      }
      
      localStorage.setItem("aether_token", data.access_token);
      localStorage.setItem("aether_user", JSON.stringify(data.user));
      
      setStep("welcome");
      
      setTimeout(() => {
        onSuccess(data.user.email, data.user.displayName || data.user.email.split("@")[0]);
        setLoading(false);
      }, 1200);
    } catch (err: any) {
      console.error("Social login aborted:", err);
      setErrorMessage(err.message || "Social identity mapping failed.");
      setStep("form");
      setLoading(false);
    }
  };

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setErrorMessage("please fill in your email and passphrase.");
      return;
    }
    setErrorMessage("");
    setLoading(true);
    setStep("verifying");

    try {
      const endpoint = isSignUp ? "/auth/register" : "/auth/login";
      const payload: any = { email, password };
      if (isSignUp) {
        payload.displayName = email.split("@")[0].toLowerCase();
      }

      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || data.detail || "Authentication aborted. Check properties.");
      }

      localStorage.setItem("aether_token", data.access_token);
      localStorage.setItem("aether_user", JSON.stringify(data.user));

      setStep("welcome");
      
      setTimeout(() => {
        onSuccess(data.user.email, data.user.displayName || data.user.email.split("@")[0]);
        setLoading(false);
      }, 1200);
    } catch (err: any) {
      console.error("Authentication crash:", err);
      setErrorMessage(err.message || "access phrase verification failed.");
      setStep("form");
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-150 flex items-center justify-center p-4">
      
      {/* Absolute Backdrop with soft blur */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-[#050505]/80 backdrop-blur-xl cursor-pointer"
        id="auth-backdrop-trigger"
      />

      {/* Floating Centered Authentication Card Panel */}
      <motion.div
        initial={{ opacity: 0, scale: 0.97, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97, y: 15 }}
        transition={{ type: "spring", stiffness: 350, damping: 28 }}
        className="relative w-full max-w-[400px] bg-[#0D0D0D] border border-[#1C1C1C]/65 rounded-3xl shadow-[0_32px_80px_rgba(0,0,0,0.85)] p-8 z-10 select-none text-left"
        id="auth-floating-card-body"
      >
        
        {/* Close trigger button */}
        <button 
          onClick={onClose}
          className="absolute top-5 right-5 p-1.5 rounded-full bg-[#1C1C1C]/40 hover:bg-[#1C1C1C]/80 text-[#7A7A7A] hover:text-[#F3F1EB] transition-colors cursor-pointer"
          aria-label="Dismiss gate entry card"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Content switch box */}
        <AnimatePresence mode="wait">
          
          {step === "form" && (
            <motion.div
              key="auth-gate-form"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col text-left"
            >
              
              {/* Minimal ÆTHER brand presentation */}
              <div className="text-center mb-8 pt-2">
                <span className="text-[25px] font-display text-[#F3F1EB] tracking-[0.25em] block leading-tight font-light lowercase">
                  æther
                </span>
                <span className="text-[10px] uppercase font-sans tracking-[0.2em] text-[#7A7A7A] mt-2 block font-light">
                  digital creator workspace
                </span>
              </div>

              {/* Minimal monochrome chibi AEL integrated subtly */}
              <div className="bg-[#050505] rounded-2xl border border-[#1C1C1C]/50 p-4 mb-6 flex gap-4 items-center group hover:border-[#7A7A7A]/25 transition-all duration-300">
                <div className="w-10 h-10 rounded-full overflow-hidden border border-[#1C1C1C] bg-[#0D0D0D] shrink-0">
                  <img 
                    src="/src/assets/images/ael_system_observer_main_1779266849341.png" 
                    alt="AEL Mini Portrait" 
                    className="w-full h-full object-cover brightness-110"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <span className="text-[11.5px] italic text-[#B8B8B8] block font-serif font-light leading-normal">
                    "AEL has prepared your files."
                  </span>
                </div>
              </div>

              {/* External Social Unified Monochrome Triggers */}
              <div className="grid grid-cols-3 gap-2 mb-4">
                <button
                  type="button"
                  onClick={() => handleSocialLogin("Google")}
                  className="py-2.5 rounded-full bg-[#050505] border border-[#1C1C1C]/75 hover:border-[#7A7A7A] transition-colors flex items-center justify-center gap-1.5 text-[10px] font-sans lowercase text-[#B8B8B8] hover:text-[#F3F1EB] cursor-pointer"
                >
                  <Chrome className="w-3.5 h-3.5 text-[#7A7A7A]" />
                  <span>Google</span>
                </button>
                
                <button
                  type="button"
                  onClick={() => handleSocialLogin("Apple")}
                  className="py-2.5 rounded-full bg-[#050505] border border-[#1C1C1C]/75 hover:border-[#7A7A7A] transition-colors flex items-center justify-center gap-1.5 text-[10px] font-sans lowercase text-[#B8B8B8] hover:text-[#F3F1EB] cursor-pointer"
                >
                  <Apple className="w-3.5 h-3.5 text-[#7A7A7A]" />
                  <span>Apple</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleSocialLogin("Discord")}
                  className="py-2.5 rounded-full bg-[#050505] border border-[#1C1C1C]/75 hover:border-[#7A7A7A]/50 transition-colors flex items-center justify-center gap-1.5 text-[10px] font-sans lowercase text-[#B8B8B8] hover:text-[#F3F1EB] cursor-pointer"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-[#7A7A7A]" />
                  <span>Discord</span>
                </button>
              </div>

              {/* Decorative split rule */}
              <div className="relative flex py-3 items-center mb-3">
                <div className="flex-grow border-t border-[#1C1C1C]/30" />
                <span className="flex-shrink mx-3 text-[8.5px] font-sans text-[#7A7A7A] uppercase tracking-[0.15em] lowercase">
                  or email sign in
                </span>
                <div className="flex-grow border-t border-[#1C1C1C]/30" />
              </div>

              {/* Display Entry Error Message */}
              {errorMessage && (
                <div className="mb-4 text-[10px] text-red-400 lowercase text-center bg-red-950/20 py-2 rounded-xl border border-red-900/40">
                  {errorMessage}
                </div>
              )}

              {/* Standard Email input */}
              <form onSubmit={handleEmailSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-sans text-[#7A7A7A] uppercase tracking-wider block pl-2 lowercase">
                    workspace email
                  </label>
                  <div className="relative">
                    <Mail className="w-3.5 h-3.5 text-[#7A7A7A] absolute left-3.5 top-3" />
                    <input 
                      type="email"
                      placeholder="creator@aether.net"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-[#050505] border border-[#1C1C1C] rounded-xl pl-10 pr-4 py-2.5 text-xs text-[#F3F1EB] placeholder-[#7A7A7A]/60 focus:outline-none focus:border-[#7A7A7A] lowercase font-sans tracking-wide transition-colors"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-sans text-[#7A7A7A] uppercase tracking-wider block pl-2 lowercase">
                    access phrase
                  </label>
                  <div className="relative">
                    <Lock className="w-3.5 h-3.5 text-[#7A7A7A] absolute left-3.5 top-3" />
                    <input 
                      type="password"
                      placeholder="••••••••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full bg-[#050505] border border-[#1C1C1C] rounded-xl pl-10 pr-4 py-2.5 text-xs text-[#F3F1EB] focus:outline-none focus:border-[#7A7A7A] font-sans tracking-widest transition-colors"
                      required
                    />
                  </div>
                </div>

                {/* Confirm entry trigger */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 mt-4 rounded-full bg-[#F3F1EB] hover:bg-[#B8B8B8] text-[#050505] text-[11.5px] font-sans font-semibold tracking-widest transition-all flex items-center justify-center gap-1.5 lowercase hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
                >
                  <span>{isSignUp ? "initialize access" : "sign in to workspace"}</span>
                  <ArrowRight className="w-4 h-4 text-[#050505]" />
                </button>
              </form>

              {/* Bottom login state pivot toggle */}
              <div className="text-center mt-6 pt-4 border-t border-[#1C1C1C]/30">
                <button 
                  type="button"
                  onClick={() => {
                    setIsSignUp(!isSignUp);
                    setErrorMessage("");
                  }}
                  className="text-[10px] font-sans text-[#7A7A7A] hover:text-[#B8B8B8] lowercase transition-colors cursor-pointer"
                >
                  {isSignUp 
                    ? "previously registered? sign in here" 
                    : "new to aether? register workspace"}
                </button>
              </div>

            </motion.div>
          )}

          {step === "verifying" && (
            <motion.div
              key="auth-gate-verifying"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-12 text-center"
            >
              <div className="relative w-12 h-12 mb-6 flex items-center justify-center">
                <span className="absolute inset-0 rounded-full border border-dashed border-[#7A7A7A] animate-spin duration-[5s]" />
              </div>
              <span className="text-[11px] font-sans text-[#F3F1EB] tracking-widest block lowercase animate-pulse">
                authenticating...
              </span>
            </motion.div>
          )}

          {step === "welcome" && (
            <motion.div
              key="auth-gate-welcome"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-8 text-center space-y-4"
            >
              <span className="text-[15px] font-display text-[#F3F1EB] tracking-wider block lowercase">
                access granted
              </span>
              <div className="bg-[#050505] rounded-2xl border border-[#1C1C1C] p-4 text-[12.5px] text-[#B8B8B8] italic font-serif font-light leading-relaxed max-w-[280px]">
                "your creator attributes are synchronized. welcome back to aether focus workspace."
              </div>
            </motion.div>
          )}

        </AnimatePresence>

      </motion.div>
    </div>
  );
}
