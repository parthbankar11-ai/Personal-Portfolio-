import { useState, useRef, useEffect } from "react";
import { Message } from "../types";
import { Send, Bot, User, Sparkles, Terminal, ChevronRight, X, Minimize2, Maximize2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const SUGGESTED_PROMPTS = [
  { text: "About Parth", icon: "👤", prompt: "Tell me a brief overview of Parth Dhanaji Bankar." },
  { text: "His AIDS Major", icon: "🧬", prompt: "What does he study in his AIDS BTech program?" },
  { text: "Programming Skills", icon: "💻", prompt: "Tell me about his technical skills in C, AI, and Vibe Coding." },
  { text: "Academic Score", icon: "📈", prompt: "What are his 10th and 12th percentages?" }
];

export default function AICompanion() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      sender: "bot",
      text: "👋 Hello! I am **ParthAI**, Parth's interactive portfolio agent.\n\nAsk me anything about his BTech in **Artificial Intelligence & Data Science**, programming, academic highlights, or professional background!",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Scroll to bottom whenever messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isOpen, isMinimized]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || isLoading) return;

    const userMsg: Message = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputMessage("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: textToSend,
          history: messages.map(m => ({ sender: m.sender, text: m.text }))
        }),
      });

      if (!response.ok) {
        throw new Error("API Node returned non-ok status.");
      }

      const data = await response.json();

      const botMsg: Message = {
        id: `bot-${Date.now()}`,
        sender: "bot",
        text: data.reply || "I apologize, I didn't catch that correctly. Can you restate it?",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch (e: any) {
      const errorMsg: Message = {
        id: `err-${Date.now()}`,
        sender: "bot",
        text: "⚡ **Neural Link Interrupted**: Failed to synchronize with Gemini API. Please test if you added the API key to your *Settings > Secrets* menu.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const parseMarkdown = (text: string) => {
    // Simple secure parsing for bold and backticks
    let html = text
      .replace(/\*\*(.*?)\*\*/g, "<strong class='text-blue-400 font-semibold'>$1</strong>")
      .replace(/`(.*?)`/g, "<code class='bg-[#161622] text-[#38bdf8] px-1.5 py-0.5 rounded text-xs font-mono border border-blue-900/40'>$1</code>");
    return <span dangerouslySetInnerHTML={{ __html: html }} />;
  };

  return (
    <>
      {/* Floating launcher button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            id="ai-companion-launcher"
            onClick={() => setIsOpen(true)}
            initial={{ scale: 0.8, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 20 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-5 py-3.5 bg-gradient-to-r from-blue-700 to-indigo-600 hover:from-blue-600 hover:to-indigo-500 text-white font-medium rounded-full shadow-2xl shadow-blue-500/20 border border-blue-400/20 cursor-pointer"
          >
            <Sparkles className="w-5 h-5 text-blue-200 animate-pulse" />
            <span className="font-display tracking-tight">Ask ParthAI</span>
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Main chat companion container */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="ai-companion-container"
            initial={{ opacity: 0, y: 100, scale: 0.95 }}
            animate={isMinimized ? { height: "64px", y: 0, scale: 1, opacity: 1 } : { height: "540px", y: 0, scale: 1, opacity: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.95 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed bottom-6 right-6 z-50 w-full max-w-[400px] bg-[#0c0c16]/95 border border-blue-900/40 rounded-2xl shadow-2xl backdrop-blur-xl flex flex-col overflow-hidden glow-card"
          >
            {/* Companion Header */}
            <div className="flex items-center justify-between px-4 py-3.5 bg-[#121226]/80 border-b border-blue-900/30">
              <div className="flex items-center gap-2.5">
                <div className="relative">
                  <div className="p-1.5 bg-blue-950/50 border border-blue-500/30 rounded-lg text-blue-400">
                    <Terminal className="w-4 h-4" />
                  </div>
                  <span className="absolute bottom-0 right-0 w-2 h-2 bg-emerald-500 border border-[#08080c] rounded-full animate-pulse"></span>
                </div>
                <div>
                  <h4 className="text-sm font-display font-medium text-white tracking-wide flex items-center gap-1.5">
                    ParthAI <span className="text-[10px] bg-blue-950/80 text-blue-400 px-1.5 py-0.5 rounded border border-blue-900/60 font-mono">NODE_3.5</span>
                  </h4>
                  {!isMinimized && <p className="text-[10px] text-zinc-400 font-sans">Empowered by Gemini 3.5</p>}
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  onClick={() => setIsMinimized(!isMinimized)}
                  className="p-1.5 text-zinc-400 hover:text-white hover:bg-[#1c1c38]/50 rounded-md transition-colors"
                  title={isMinimized ? "Expand Chat" : "Collapse Chat"}
                >
                  {isMinimized ? <Maximize2 className="w-3.5 h-3.5" /> : <Minimize2 className="w-3.5 h-3.5" />}
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 text-zinc-400 hover:text-rose-400 hover:bg-[#1c1c38]/50 rounded-md transition-colors"
                  title="Close Agent"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Chat Body & Messages */}
            {!isMinimized && (
              <>
                <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gradient-to-b from-transparent to-[#0a0a14]/60">
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex gap-2.5 ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                    >
                      {msg.sender === "bot" && (
                        <div className="w-7 h-7 shrink-0 rounded-lg bg-indigo-950/60 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
                          <Bot className="w-4 h-4" />
                        </div>
                      )}
                      <div
                        className={`max-w-[80%] rounded-2xl px-3.5 py-2.5 text-xs font-sans leading-relaxed shadow-sm ${
                          msg.sender === "user"
                            ? "bg-blue-600 text-white rounded-tr-none"
                            : "bg-[#15152a]/90 text-zinc-200 border border-blue-950/40 rounded-tl-none"
                        }`}
                      >
                        <div>{parseMarkdown(msg.text)}</div>
                        <span className="block mt-1 text-[9px] text-right text-zinc-500/80 font-mono">{msg.timestamp}</span>
                      </div>
                      {msg.sender === "user" && (
                        <div className="w-7 h-7 shrink-0 rounded-lg bg-blue-950/60 border border-blue-500/30 flex items-center justify-center text-blue-400">
                          <User className="w-4 h-4" />
                        </div>
                      )}
                    </div>
                  ))}

                  {/* Typing Loader */}
                  {isLoading && (
                    <div className="flex gap-2.5 justify-start">
                      <div className="w-7 h-7 rounded-lg bg-indigo-950/60 border border-indigo-500/30 flex items-center justify-center text-indigo-400 animate-pulse">
                        <Bot className="w-4 h-4" />
                      </div>
                      <div className="bg-[#15152a]/90 border border-blue-950/40 text-zinc-400 rounded-2xl rounded-tl-none px-4 py-3 text-xs flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></span>
                        <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></span>
                        <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></span>
                      </div>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </div>

                {/* Suggested Prompts Grid */}
                <div className="px-4 py-2 bg-[#090912] border-t border-blue-900/20 overflow-x-auto whitespace-nowrap flex gap-1.5 scrollbar-thin">
                  {SUGGESTED_PROMPTS.map((p, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSendMessage(p.prompt)}
                      disabled={isLoading}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#141428] hover:bg-blue-950/60 border border-blue-900/30 text-[10px] text-zinc-300 transition-all font-sans cursor-pointer disabled:opacity-50"
                    >
                      <span>{p.icon}</span>
                      <span>{p.text}</span>
                      <ChevronRight className="w-2.5 h-2.5 text-zinc-500" />
                    </button>
                  ))}
                </div>

                {/* Chat Input form */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSendMessage(inputMessage);
                  }}
                  className="p-3 bg-[#0c0c16]/95 border-t border-blue-900/30 flex gap-2 items-center"
                >
                  <input
                    type="text"
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    placeholder="Ask about skills, academics, projects..."
                    disabled={isLoading}
                    className="flex-1 bg-[#141428]/80 text-white rounded-xl px-3.5 py-2 text-xs border border-blue-900/30 focus:outline-none focus:ring-1 focus:ring-blue-500/50 focus:border-blue-500/50 disabled:opacity-50 text-[12px]"
                  />
                  <button
                    type="submit"
                    disabled={!inputMessage.trim() || isLoading}
                    className="p-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl transition-all disabled:opacity-50 disabled:bg-zinc-800 disabled:text-zinc-600 flex items-center justify-center shrink-0 cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
