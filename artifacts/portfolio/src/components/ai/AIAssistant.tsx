import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send, Trash2, Bot, ChevronDown, Download, Github, Linkedin, Mail, ExternalLink } from "lucide-react";
import { matchQuery, suggestedQuestions, type AIResponse, type Section } from "@/data/knowledge";

interface Message {
  id: number;
  role: "user" | "assistant";
  text?: string;
  response?: AIResponse;
  timestamp: Date;
}

function TypingBubble() {
  return (
    <div className="flex items-center gap-1 px-4 py-3 glass rounded-2xl rounded-bl-sm border border-white/10 w-fit">
      {[0, 1, 2].map(i => (
        <motion.div key={i} className="w-2 h-2 rounded-full bg-primary/60"
          animate={{ y: [0, -5, 0] }} transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.15 }} />
      ))}
    </div>
  );
}

/* ── Section Renderers ── */

function BulletSection({ s }: { s: Extract<Section, { type: "bullets" }> }) {
  return (
    <div className="mb-3">
      <p className="text-white/90 text-xs font-semibold mb-1.5">{s.heading}</p>
      <ul className="space-y-1">
        {s.items.map((item, i) => (
          <li key={i} className="flex items-start gap-2 text-xs text-white/70">
            <span className="text-primary mt-0.5 shrink-0">›</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function MetricsSection({ s }: { s: Extract<Section, { type: "metrics" }> }) {
  return (
    <div className="mb-3">
      {s.heading && <p className="text-white/90 text-xs font-semibold mb-1.5">{s.heading}</p>}
      <div className="grid grid-cols-2 gap-2">
        {s.items.map((m, i) => (
          <div key={i} className="glass rounded-xl border border-primary/20 p-2.5 text-center">
            <div className="font-heading font-bold text-base gradient-text leading-none mb-0.5">{m.value}</div>
            <div className="text-white/40 text-[10px] leading-tight">{m.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function TableSection({ s }: { s: Extract<Section, { type: "table" }> }) {
  return (
    <div className="mb-3">
      <p className="text-white/90 text-xs font-semibold mb-1.5">{s.heading}</p>
      <div className="overflow-x-auto rounded-xl border border-white/10">
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-white/10">
              {s.headers.map((h, i) => (
                <th key={i} className="px-3 py-2 text-left text-white/40 font-medium whitespace-nowrap">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {s.rows.map((row, ri) => (
              <tr key={ri} className="border-b border-white/5 last:border-0">
                {row.map((cell, ci) => (
                  <td key={ci} className="px-3 py-2 text-white/70 whitespace-nowrap">{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const tagColors: Record<string, string> = {
  FastAPI: "bg-green-500/15 text-green-300",
  TensorFlow: "bg-orange-500/15 text-orange-300",
  Redis: "bg-red-500/15 text-red-300",
  FAISS: "bg-purple-500/15 text-purple-300",
  Docker: "bg-blue-400/15 text-blue-300",
  RoBERTa: "bg-yellow-500/15 text-yellow-300",
  HuggingFace: "bg-amber-500/15 text-amber-300",
  Streamlit: "bg-red-400/15 text-red-200",
  Plotly: "bg-violet-500/15 text-violet-300",
  Production: "bg-green-500/20 text-green-300",
  Completed: "bg-blue-500/20 text-blue-300",
};

function CardsSection({ s }: { s: Extract<Section, { type: "cards" }> }) {
  return (
    <div className="mb-3">
      <p className="text-white/90 text-xs font-semibold mb-1.5">{s.heading}</p>
      <div className="space-y-2">
        {s.items.map((card, i) => (
          <div key={i} className="glass rounded-xl border border-white/10 p-3 hover:border-primary/30 transition-colors">
            <div className="flex items-start justify-between gap-2 mb-1.5">
              <p className="text-white text-xs font-semibold leading-tight">{card.title}</p>
              {card.badge && (
                <span className={`shrink-0 px-1.5 py-0.5 rounded-full text-[10px] font-medium ${tagColors[card.badge] ?? "bg-primary/15 text-primary"}`}>
                  {card.badge}
                </span>
              )}
            </div>
            <p className="text-white/50 text-[11px] leading-relaxed mb-2">{card.sub}</p>
            {card.tags.length > 0 && (
              <div className="flex flex-wrap gap-1">
                {card.tags.map(t => (
                  <span key={t} className={`px-1.5 py-0.5 rounded text-[10px] ${tagColors[t] ?? "bg-white/10 text-white/50"}`}>{t}</span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function PillsSection({ s }: { s: Extract<Section, { type: "pills" }> }) {
  return (
    <div className="mb-3">
      <p className="text-white/90 text-xs font-semibold mb-1.5">{s.heading}</p>
      <div className="flex flex-wrap gap-1.5">
        {s.items.map(p => (
          <span key={p} className="px-2 py-0.5 rounded-full text-[11px] bg-primary/10 border border-primary/20 text-primary">{p}</span>
        ))}
      </div>
    </div>
  );
}

function ContactSection() {
  return (
    <div className="mb-3">
      <p className="text-white/90 text-xs font-semibold mb-2">📬 Contact Karthik</p>
      <div className="space-y-2">
        <a href="mailto:karthiktunuguntla000@gmail.com" className="flex items-center gap-2 px-3 py-2 glass rounded-xl border border-white/10 hover:border-primary/30 text-white/70 hover:text-white transition-all text-xs">
          <Mail className="w-3.5 h-3.5 text-primary" /> karthiktunuguntla000@gmail.com
        </a>
        <a href="https://github.com/karthiktunuguntla" target="_blank" rel="noreferrer" className="flex items-center gap-2 px-3 py-2 glass rounded-xl border border-white/10 hover:border-primary/30 text-white/70 hover:text-white transition-all text-xs">
          <Github className="w-3.5 h-3.5" /> github.com/karthiktunuguntla
        </a>
        <a href="https://www.linkedin.com/in/karthiktunuguntla/" target="_blank" rel="noreferrer" className="flex items-center gap-2 px-3 py-2 glass rounded-xl border border-white/10 hover:border-blue-400/30 text-white/70 hover:text-white transition-all text-xs">
          <Linkedin className="w-3.5 h-3.5 text-blue-400" /> linkedin.com/in/karthiktunuguntla
        </a>
      </div>
    </div>
  );
}

function TextSection({ s }: { s: Extract<Section, { type: "text" }> }) {
  return (
    <div className="mb-3">
      {s.heading && <p className="text-white/90 text-xs font-semibold mb-1">{s.heading}</p>}
      <p className="text-white/60 text-xs leading-relaxed">{s.content}</p>
    </div>
  );
}

function renderSection(s: Section, i: number) {
  switch (s.type) {
    case "bullets": return <BulletSection key={i} s={s} />;
    case "metrics": return <MetricsSection key={i} s={s} />;
    case "table": return <TableSection key={i} s={s} />;
    case "cards": return <CardsSection key={i} s={s} />;
    case "pills": return <PillsSection key={i} s={s} />;
    case "contact": return <ContactSection key={i} />;
    case "text": return <TextSection key={i} s={s} />;
    default: return null;
  }
}

/* ── Quick Actions ── */
function QuickActions({ onAsk }: { onAsk: (q: string) => void }) {
  return (
    <div className="flex flex-wrap gap-1.5 pt-1">
      <a href="#" className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-[11px] hover:bg-primary/20 transition-colors">
        <Download className="w-3 h-3" /> Resume
      </a>
      <a href="https://github.com/karthiktunuguntla" target="_blank" rel="noreferrer" className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/60 text-[11px] hover:text-white hover:border-white/20 transition-colors">
        <Github className="w-3 h-3" /> GitHub
      </a>
      <button onClick={() => onAsk("Show his projects")} className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/60 text-[11px] hover:text-white hover:border-white/20 transition-colors">
        <ExternalLink className="w-3 h-3" /> Projects
      </button>
      <button onClick={() => onAsk("How can I contact him?")} className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/60 text-[11px] hover:text-white hover:border-white/20 transition-colors">
        <Mail className="w-3 h-3" /> Contact
      </button>
    </div>
  );
}

/* ── Message Bubble ── */
function AssistantBubble({ msg, onAsk }: { msg: Message; onAsk: (q: string) => void }) {
  if (msg.role === "user") {
    return (
      <div className="flex justify-end">
        <div className="max-w-[82%] px-4 py-2.5 rounded-2xl rounded-br-sm bg-primary/20 border border-primary/30">
          <p className="text-sm text-white">{msg.text}</p>
        </div>
      </div>
    );
  }

  const resp = msg.response;
  if (!resp) return null;

  return (
    <div className="flex gap-2.5">
      <div className="shrink-0 w-7 h-7 mt-0.5 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center">
        <Bot className="w-3.5 h-3.5 text-primary" />
      </div>
      <div className="flex-1 min-w-0">
        {/* Summary */}
        <div className="glass rounded-2xl rounded-bl-sm border border-white/10 p-3 mb-2">
          <p className="text-white/90 text-xs font-medium leading-relaxed mb-3">{resp.summary}</p>
          {resp.sections.map((s, i) => renderSection(s, i))}
        </div>

        {/* Follow-up suggestions */}
        {resp.followUps.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-1.5">
            {resp.followUps.map(q => (
              <button key={q} onClick={() => onAsk(q)}
                className="text-[11px] px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-white/50 hover:text-white hover:border-primary/30 transition-colors text-left">
                {q}
              </button>
            ))}
          </div>
        )}

        {/* Quick actions on first message */}
        {msg.id === 0 && <QuickActions onAsk={onAsk} />}

        <p className="text-white/20 text-[10px] mt-1">
          {msg.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
        </p>
      </div>
    </div>
  );
}

/* ── Main Component ── */
let _id = 1;

export function AIAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([{
    id: 0,
    role: "assistant",
    response: matchQuery(""),
    timestamp: new Date(),
  }]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [showInitSuggestions, setShowInitSuggestions] = useState(true);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open && bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, typing, open]);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 300);
  }, [open]);

  const ask = async (query: string) => {
    const q = query.trim();
    if (!q) return;
    setInput("");
    setShowInitSuggestions(false);

    const userMsg: Message = { id: _id++, role: "user", text: q, timestamp: new Date() };
    setMessages(prev => [...prev, userMsg]);
    setTyping(true);

    await new Promise(r => setTimeout(r, 600 + Math.random() * 500));
    const response = matchQuery(q);
    setTyping(false);

    setMessages(prev => [...prev, { id: _id++, role: "assistant", response, timestamp: new Date() }]);
  };

  const clearChat = () => {
    setMessages([{ id: 0, role: "assistant", response: matchQuery(""), timestamp: new Date() }]);
    setShowInitSuggestions(true);
  };

  return (
    <>
      {/* Floating Trigger */}
      <motion.button onClick={() => setOpen(o => !o)}
        className="fixed bottom-6 right-6 z-[80] w-14 h-14 rounded-full bg-primary border border-primary/70 flex items-center justify-center shadow-lg hover:bg-primary/90 transition-all glow-blue"
        whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.95 }} aria-label="Open AI Assistant">
        <AnimatePresence mode="wait">
          {open
            ? <motion.div key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}><ChevronDown className="w-6 h-6 text-white" /></motion.div>
            : <motion.div key="chat" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}><MessageCircle className="w-6 h-6 text-white" /></motion.div>
          }
        </AnimatePresence>
        {!open && (
          <motion.div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full border-2 border-[#050816]"
            animate={{ scale: [1, 1.3, 1] }} transition={{ duration: 2, repeat: Infinity }} />
        )}
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ type: "spring", damping: 26, stiffness: 320 }}
            className="fixed bottom-24 right-6 z-[80] w-[370px] max-w-[calc(100vw-3rem)] h-[560px] max-h-[82vh] flex flex-col rounded-2xl border border-white/10 shadow-2xl overflow-hidden"
            style={{ background: "rgba(5, 8, 22, 0.96)", backdropFilter: "blur(24px)" }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-primary/15 border border-primary/30 flex items-center justify-center">
                  <Bot className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <p className="text-white text-sm font-semibold leading-none mb-0.5">Portfolio Guide</p>
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                    <span className="text-green-400 text-[10px]">AI-powered · No external APIs</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button onClick={clearChat} className="p-1.5 rounded-lg hover:bg-white/10 transition-colors text-white/30 hover:text-white" title="Clear chat">
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
                <button onClick={() => setOpen(false)} className="p-1.5 rounded-lg hover:bg-white/10 transition-colors text-white/30 hover:text-white">
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-3 space-y-3">
              {messages.map(m => <AssistantBubble key={m.id} msg={m} onAsk={ask} />)}

              {/* Initial suggested questions */}
              {showInitSuggestions && messages.length <= 1 && (
                <div className="pt-1">
                  <p className="text-white/30 text-[11px] mb-2 px-1">Suggested:</p>
                  <div className="flex flex-wrap gap-1.5">
                    {suggestedQuestions.slice(0, 5).map(q => (
                      <button key={q} onClick={() => ask(q)}
                        className="text-[11px] px-2.5 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary hover:bg-primary/20 transition-colors">
                        {q}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {typing && (
                <div className="flex gap-2.5">
                  <div className="w-7 h-7 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center shrink-0">
                    <Bot className="w-3.5 h-3.5 text-primary" />
                  </div>
                  <TypingBubble />
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* Input */}
            <div className="px-3 py-3 border-t border-white/10 shrink-0">
              <form onSubmit={e => { e.preventDefault(); ask(input); }} className="flex gap-2">
                <input
                  ref={inputRef}
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  placeholder="Ask about Karthik..."
                  className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-white text-sm placeholder:text-white/20 outline-none focus:border-primary/40 transition-colors"
                />
                <button type="submit" disabled={!input.trim() || typing}
                  className="p-2.5 rounded-xl bg-primary/20 border border-primary/30 text-primary hover:bg-primary/30 transition-all disabled:opacity-30">
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
