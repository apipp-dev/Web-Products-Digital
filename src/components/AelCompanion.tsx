import React, { useState, useRef, useEffect } from "react";
import { Send, X, Disc } from "lucide-react";

interface AelCompanionProps {
  onAdjustDuality: (val: number) => void;
  onNavigateToSection: (sec: string) => void;
  onApplyPreset: (keyword: string) => void;
  dualityBalance: number;
}

interface Message {
  role: "user" | "assistant";
  content: string;
  time: string;
}

export default function AelCompanion({ 
  onAdjustDuality, 
  onNavigateToSection, 
  onApplyPreset,
  dualityBalance
}: AelCompanionProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [inputText, setInputText] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "hello creator. i am ael. let us focus on your cinematic balance today. ask me about custom presets, orthochromatic styling, or sensory parameters.",
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || loading) return;

    const userMsg = inputText;
    setInputText("");
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    setMessages(prev => [...prev, { role: "user", content: userMsg, time: timestamp }]);
    setLoading(true);

    try {
      const chatHistory = messages.map(m => ({ role: m.role, content: m.content }));
      
      const res = await fetch("/api/ael-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMsg, history: chatHistory })
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Connection lost");
      }

      setMessages(prev => [...prev, {
        role: "assistant",
        content: data.response,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);

    } catch (err) {
      setMessages(prev => [...prev, {
        role: "assistant",
        content: "my synapse experienced quiet noise. let us adjust contrast and retry.",
        time: timestamp
      }]);
    } finally {
      setLoading(false);
    }
  };

  const applySuggestedMood = (moodName: string) => {
    onApplyPreset(moodName);
    onNavigateToSection("synth-console");
    setMessages(prev => [...prev, {
      role: "assistant",
      content: `i have synthesized suggested formulas for: ${moodName.toLowerCase()}. view them in the synthesis panel.`,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }]);
  };

  return (
    <>
      {/* Tiny monochrome floating pill '◉ ael' in bottom-left */}
      <div className="fixed bottom-6 left-6 z-140 flex items-center gap-2 pointer-events-auto">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`flex items-center gap-2.5 pl-2 pr-4 py-1.5 border rounded-full shadow-[0_12px_36px_rgba(0,0,0,0.6)] cursor-pointer select-none transition-all duration-500 font-sans text-[12.5px] font-medium tracking-wide ${
            isOpen 
              ? "bg-[#F3F1EB] text-[#050505] border-[#F3F1EB]" 
              : "bg-[#050505]/90 text-[#F3F1EB]/85 border-[#1C1C1C]/70 backdrop-blur-md hover:border-[#7A7A7A]"
          }`}
          id="ael-companion-toggle"
        >
          <div className="relative w-6 h-6 rounded-full overflow-hidden border border-[#1C1C1C]/40 bg-[#050505] shrink-0">
            <img 
              src="/src/assets/images/ael_system_observer_main_1779266849341.png" 
              alt="AEL Portrait" 
              className="w-full h-full object-cover animate-pulse-slow"
              referrerPolicy="no-referrer"
            />
            <span className="absolute bottom-0 right-0 w-1.5 h-1.5 rounded-full bg-green-500 border border-black animate-pulse" />
          </div>
          <span>ael</span>
        </button>
      </div>

      {/* Minimal elegant assistant sheet when opened */}
      {isOpen && (
        <div 
          className="fixed bottom-20 left-6 z-140 w-[350px] bg-[#0D0D0D] border border-[#1C1C1C]/65 rounded-2xl shadow-[0_30px_60px_rgba(0,0,0,0.85)] overflow-hidden flex flex-col animate-fade-in pointer-events-auto"
          id="ael-panel-display"
        >
          
          {/* Header */}
          <div className="p-4 border-b border-[#1C1C1C]/40 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="relative w-7 h-7 rounded-full overflow-hidden border border-[#1C1C1C]/50 bg-[#050505] shrink-0">
                <img 
                  src="/src/assets/images/ael_system_observer_main_1779266849341.png" 
                  alt="AEL Header Portrait" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <span className="text-xs font-sans font-medium text-[#F3F1EB] tracking-wide lowercase block leading-none">ael companion</span>
                <span className="text-[7.5px] font-sans text-green-500 tracking-wider uppercase block mt-1 leading-none font-medium">system observer [active]</span>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="p-1 rounded text-[#7A7A7A] hover:text-[#F3F1EB] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Dialogue display frame */}
          <div className="h-60 overflow-y-auto p-4 space-y-4 no-scrollbar bg-[#050505]">
            {messages.map((msg, idx) => (
              <div 
                key={idx}
                className={`flex flex-col max-w-[85%] ${msg.role === "user" ? "ml-auto items-end" : "mr-auto items-start"}`}
              >
                <div className={`p-3.5 rounded-2xl text-[12px] leading-relaxed font-sans font-light ${
                  msg.role === "user" 
                    ? "bg-[#F3F1EB] text-black font-medium text-left" 
                    : "bg-[#0D0D0D] border border-[#1C1C1C]/50 text-[#F3F1EB] text-left"
                }`}>
                  <p className={msg.role === "assistant" ? "lowercase" : undefined}>
                    {msg.content}
                  </p>
                </div>
                <span className="text-[7.5px] text-[#7A7A7A] mt-1 uppercase tracking-widest block px-1">
                  {msg.role === "assistant" ? "ael observer" : "creator"}
                </span>
              </div>
            ))}

            {loading && (
              <div className="flex flex-col items-start max-w-[80%]">
                <div className="bg-[#0D0D0D] border border-[#1C1C1C]/50 p-3 rounded-2xl flex items-center gap-2">
                  <div className="flex gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#F3F1EB]/80 animate-bounce delay-100" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#F3F1EB]/80 animate-bounce delay-200" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#F3F1EB]/80 animate-bounce delay-300" />
                  </div>
                </div>
              </div>
            )}
            
            <div ref={chatEndRef} />
          </div>

          {/* Suggested Quick Dialogues */}
          <div className="p-3 bg-transparent border-t border-[#1C1C1C]/40 flex gap-2 overflow-x-auto no-scrollbar py-2 shrink-0 select-none">
            <button 
              onClick={() => applySuggestedMood("stark stillness")}
              className="px-3 py-1.5 rounded-full bg-[#050505] border border-[#1C1C1C]/60 text-[10px] font-sans text-[#7A7A7A] hover:text-[#F3F1EB] whitespace-nowrap lowercase cursor-pointer"
            >
              stark stillness
            </button>
            <button 
              onClick={() => applySuggestedMood("nitrate glow")}
              className="px-3 py-1.5 rounded-full bg-[#050505] border border-[#1C1C1C]/60 text-[10px] font-sans text-[#7A7A7A] hover:text-[#F3F1EB] whitespace-nowrap lowercase cursor-pointer"
            >
              nitrate glow
            </button>
          </div>

          {/* Prompt Dialog Input form */}
          <form 
            onSubmit={handleSendMessage}
            className="p-3 border-t border-[#1C1C1C]/40 flex items-center gap-2 bg-[#0D0D0D]"
          >
            <input
              type="text"
              maxLength={100}
              placeholder="address ael..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              className="flex-1 bg-transparent border-b border-[#1C1C1C] focus:border-[#7A7A7A] text-[12px] px-2 py-1.5 text-white placeholder-[#7A7A7A] focus:outline-none font-sans font-light lowercase"
              id="ael-dialogue-input"
            />
            <button
              type="submit"
              disabled={!inputText.trim() || loading}
              className="p-2 rounded-full bg-[#F3F1EB] text-[#050505] hover:bg-[#B8B8B8] disabled:opacity-45 transition-colors cursor-pointer"
            >
              <Send className="w-3.5 h-3.5 text-matte-black" />
            </button>
          </form>

        </div>
      )}
    </>
  );
}
