import { useState, useRef, useEffect, KeyboardEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TerminalIcon, X, Minus, Square } from "lucide-react";

type OutputLine = { text: string; type: "command" | "output" | "error" | "info" | "success" };

const PROMPT = "karthik@portfolio:~$";

const commands: Record<string, () => OutputLine[]> = {
  help: () => [
    { text: "Available commands:", type: "info" },
    { text: "", type: "output" },
    { text: "  whoami          — Who is Karthik?", type: "output" },
    { text: "  about           — About and summary", type: "output" },
    { text: "  skills          — Technical skills", type: "output" },
    { text: "  projects        — Featured projects", type: "output" },
    { text: "  experience      — Work experience", type: "output" },
    { text: "  education       — Academic background", type: "output" },
    { text: "  certificates    — Certifications", type: "output" },
    { text: "  achievements    — Key achievements", type: "output" },
    { text: "  resume          — Resume info", type: "output" },
    { text: "  github          — GitHub profile", type: "output" },
    { text: "  linkedin        — LinkedIn profile", type: "output" },
    { text: "  contact         — Contact details", type: "output" },
    { text: "  clear           — Clear terminal", type: "output" },
  ],
  whoami: () => [
    { text: "Karthik Tunuguntla", type: "success" },
    { text: "Data Scientist | Machine Learning Engineer", type: "info" },
    { text: "Vijayawada, Andhra Pradesh, India", type: "output" },
    { text: "", type: "output" },
    { text: "B.Tech AI & ML student (2023-2027) building production-grade", type: "output" },
    { text: "ML systems. Currently interning at Zaalima Development.", type: "output" },
  ],
  about: () => [
    { text: "┌─────────────────────────────────────────────────────┐", type: "info" },
    { text: "│              KARTHIK TUNUGUNTLA                     │", type: "info" },
    { text: "└─────────────────────────────────────────────────────┘", type: "info" },
    { text: "", type: "output" },
    { text: "Passionate Data Scientist & ML Engineer specializing in:", type: "output" },
    { text: "  → Hybrid Recommendation Systems", type: "success" },
    { text: "  → NLP & Sentiment Analysis", type: "success" },
    { text: "  → Production FastAPI Backends", type: "success" },
    { text: "  → Computer Vision (CNN)", type: "success" },
    { text: "", type: "output" },
    { text: "Status: ✓ Available for opportunities", type: "success" },
  ],
  skills: () => [
    { text: "TECHNICAL SKILLS", type: "info" },
    { text: "───────────────────────────────────────", type: "output" },
    { text: "", type: "output" },
    { text: "Languages:     Python, SQL, JavaScript, TypeScript", type: "output" },
    { text: "ML/AI:         TensorFlow, Scikit-learn, HuggingFace, spaCy", type: "output" },
    { text: "NLP:           RoBERTa, NLTK, Sentiment Analysis, NER", type: "output" },
    { text: "Backend:       FastAPI, REST APIs, Redis, FAISS", type: "output" },
    { text: "Infra:         Docker, Apache Airflow, Git", type: "output" },
    { text: "Data:          Pandas, NumPy, Plotly, Streamlit", type: "output" },
    { text: "", type: "output" },
    { text: "Top Stack: Python → FastAPI → TensorFlow → Redis → Docker", type: "success" },
  ],
  projects: () => [
    { text: "FEATURED PROJECTS", type: "info" },
    { text: "───────────────────────────────────────", type: "output" },
    { text: "", type: "output" },
    { text: "[1] Context-Aware Neural Recommendation Engine", type: "success" },
    { text: "    Status: Production Project", type: "output" },
    { text: "    Stack:  Python, FastAPI, Redis, TensorFlow, FAISS, Docker", type: "output" },
    { text: "    Scale:  317K+ customers, 61K+ products, 150× cache speedup", type: "output" },
    { text: "", type: "output" },
    { text: "[2] SentimentLens — NLP Dashboard", type: "success" },
    { text: "    Status: Completed", type: "output" },
    { text: "    Stack:  Python, RoBERTa, HuggingFace, Streamlit, Plotly", type: "output" },
    { text: "", type: "output" },
    { text: "[3] Hand Gesture Recognition (CNN)", type: "success" },
    { text: "    Status: Completed", type: "output" },
    { text: "    Stack:  Python, TensorFlow, OpenCV, NumPy", type: "output" },
  ],
  experience: () => [
    { text: "WORK EXPERIENCE", type: "info" },
    { text: "───────────────────────────────────────", type: "output" },
    { text: "", type: "output" },
    { text: "► Machine Learning Intern @ SkillCraft Technology", type: "success" },
    { text: "  Period: December 2025", type: "output" },
    { text: "  • Built ML models with 95%+ accuracy", type: "output" },
    { text: "  • Feature engineering & hyperparameter tuning", type: "output" },
    { text: "", type: "output" },
    { text: "► Data Science & ML Intern @ Zaalima Development Pvt. Ltd.", type: "success" },
    { text: "  Period: May 2026 — August 2026", type: "output" },
    { text: "  • Building recommendation engine REST APIs", type: "output" },
    { text: "  • Analytics + explainability endpoints", type: "output" },
    { text: "  • FastAPI + Redis integration", type: "output" },
  ],
  education: () => [
    { text: "EDUCATION", type: "info" },
    { text: "───────────────────────────────────────", type: "output" },
    { text: "", type: "output" },
    { text: "Degree:      B.Tech — Artificial Intelligence & Machine Learning", type: "output" },
    { text: "Institution: DVR & Dr. HS MIC College of Technology", type: "output" },
    { text: "Period:      2023 — 2027", type: "output" },
    { text: "CGPA:        8.43 / 10.0", type: "success" },
  ],
  certificates: () => [
    { text: "CERTIFICATIONS", type: "info" },
    { text: "───────────────────────────────────────", type: "output" },
    { text: "", type: "output" },
    { text: "✓ Machine Learning Specialization — Coursera", type: "success" },
    { text: "✓ Deep Learning Specialization — deeplearning.ai", type: "success" },
    { text: "✓ Python for Data Science — IBM", type: "success" },
    { text: "✓ TensorFlow Developer Certificate", type: "success" },
    { text: "○ AWS Cloud Practitioner (in progress)", type: "info" },
  ],
  achievements: () => [
    { text: "KEY ACHIEVEMENTS", type: "info" },
    { text: "───────────────────────────────────────", type: "output" },
    { text: "", type: "output" },
    { text: "★ Built production recommendation engine — 317K+ customers", type: "success" },
    { text: "★ Achieved 150× cache speedup with Redis caching strategy", type: "success" },
    { text: "★ Maintained 8.43 CGPA in B.Tech AI & ML program", type: "success" },
    { text: "★ Completed 2 ML/Data Science internships", type: "success" },
    { text: "★ Built 3 production-quality end-to-end ML systems", type: "success" },
  ],
  resume: () => [
    { text: "RESUME", type: "info" },
    { text: "───────────────────────────────────────", type: "output" },
    { text: "", type: "output" },
    { text: "Download available via the Resume button in the navbar.", type: "output" },
    { text: "", type: "output" },
    { text: "Summary: Karthik Tunuguntla | Data Scientist & ML Engineer", type: "output" },
    { text: "         2 Internships | 3 Projects | B.Tech AI & ML", type: "output" },
    { text: "         Python | FastAPI | TensorFlow | Redis | Docker", type: "output" },
  ],
  github: () => [
    { text: "GITHUB PROFILE", type: "info" },
    { text: "───────────────────────────────────────", type: "output" },
    { text: "", type: "output" },
    { text: "URL:      https://github.com/karthiktunuguntla", type: "success" },
    { text: "Username: karthiktunuguntla", type: "output" },
    { text: "", type: "output" },
    { text: "Opening in a new tab...", type: "info" },
  ],
  linkedin: () => [
    { text: "LINKEDIN PROFILE", type: "info" },
    { text: "───────────────────────────────────────", type: "output" },
    { text: "", type: "output" },
    { text: "URL: https://www.linkedin.com/in/karthiktunuguntla/", type: "success" },
    { text: "", type: "output" },
    { text: "Opening in a new tab...", type: "info" },
  ],
  contact: () => [
    { text: "CONTACT INFORMATION", type: "info" },
    { text: "───────────────────────────────────────", type: "output" },
    { text: "", type: "output" },
    { text: "Email:    karthiktunuguntla000@gmail.com", type: "output" },
    { text: "GitHub:   https://github.com/karthiktunuguntla", type: "output" },
    { text: "LinkedIn: https://www.linkedin.com/in/karthiktunuguntla/", type: "output" },
    { text: "Location: Vijayawada, Andhra Pradesh, India", type: "output" },
    { text: "", type: "output" },
    { text: "Status:   ✓ Open to internships & full-time roles", type: "success" },
  ],
};

const INITIAL_LINES: OutputLine[] = [
  { text: "╔══════════════════════════════════════════╗", type: "info" },
  { text: "║     Karthik Tunuguntla — Dev Terminal    ║", type: "info" },
  { text: "╚══════════════════════════════════════════╝", type: "info" },
  { text: "", type: "output" },
  { text: "Type 'help' to see available commands.", type: "output" },
  { text: "", type: "output" },
];

export function Terminal() {
  const [open, setOpen] = useState(false);
  const [lines, setLines] = useState<OutputLine[]>(INITIAL_LINES);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [histIdx, setHistIdx] = useState(-1);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 200);
    }
  }, [open]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [lines]);

  const runCommand = (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();
    const newLines: OutputLine[] = [
      { text: `${PROMPT} ${cmd}`, type: "command" },
    ];

    if (trimmed === "") {
      setLines(prev => [...prev, ...newLines]);
      return;
    }

    if (trimmed === "clear") {
      setLines(INITIAL_LINES);
      return;
    }

    const handler = commands[trimmed];
    if (handler) {
      const output = handler();
      if (trimmed === "github") window.open("https://github.com/karthiktunuguntla", "_blank");
      if (trimmed === "linkedin") window.open("https://www.linkedin.com/in/karthiktunuguntla/", "_blank");
      setLines(prev => [...prev, ...newLines, ...output, { text: "", type: "output" }]);
    } else {
      setLines(prev => [
        ...prev,
        ...newLines,
        { text: `Command not found: ${trimmed}. Type 'help' for a list of commands.`, type: "error" },
        { text: "", type: "output" },
      ]);
    }

    setHistory(prev => [cmd, ...prev].slice(0, 50));
    setHistIdx(-1);
  };

  const handleKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      runCommand(input);
      setInput("");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const nextIdx = Math.min(histIdx + 1, history.length - 1);
      setHistIdx(nextIdx);
      setInput(history[nextIdx] ?? "");
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const nextIdx = Math.max(histIdx - 1, -1);
      setHistIdx(nextIdx);
      setInput(nextIdx === -1 ? "" : history[nextIdx] ?? "");
    } else if (e.key === "Tab") {
      e.preventDefault();
      const match = Object.keys(commands).find(k => k.startsWith(input.toLowerCase()));
      if (match) setInput(match);
    }
  };

  const colorMap: Record<OutputLine["type"], string> = {
    command: "text-primary font-semibold",
    output: "text-white/70",
    error: "text-red-400",
    info: "text-secondary",
    success: "text-green-400",
  };

  return (
    <>
      {/* Toggle Button */}
      <motion.button
        onClick={() => setOpen(o => !o)}
        className="fixed bottom-6 right-24 z-[80] w-14 h-14 rounded-full glass border border-white/10 flex items-center justify-center shadow-lg hover:border-secondary/40 hover:glow-purple transition-all"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Open Developer Terminal"
        title="Developer Terminal"
      >
        <TerminalIcon className="w-5 h-5 text-secondary" />
      </motion.button>

      {/* Terminal Window */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed bottom-24 right-24 z-[80] w-[580px] max-w-[calc(100vw-3rem)] h-[480px] rounded-2xl border border-white/10 overflow-hidden shadow-2xl flex flex-col"
            style={{ background: "rgba(5, 8, 22, 0.97)", backdropFilter: "blur(20px)" }}
          >
            {/* Title Bar */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10 bg-white/[0.02] shrink-0">
              <button onClick={() => setOpen(false)} className="w-3 h-3 rounded-full bg-red-500/80 hover:bg-red-500 transition-colors" aria-label="Close" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
              <span className="flex-1 text-center text-xs text-white/30 font-mono">karthik@portfolio — Terminal</span>
            </div>

            {/* Output */}
            <div className="flex-1 overflow-y-auto p-4 font-mono text-xs leading-relaxed space-y-0.5">
              {lines.map((line, i) => (
                <div key={i} className={colorMap[line.type]}>
                  {line.text || "\u00A0"}
                </div>
              ))}
              <div ref={bottomRef} />
            </div>

            {/* Input */}
            <div className="flex items-center gap-2 px-4 py-3 border-t border-white/10 bg-white/[0.02] shrink-0">
              <span className="text-primary font-mono text-xs shrink-0">{PROMPT}</span>
              <input
                ref={inputRef}
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={handleKey}
                className="flex-1 bg-transparent text-white/90 text-xs font-mono outline-none caret-primary"
                spellCheck={false}
                autoComplete="off"
                autoCorrect="off"
                aria-label="Terminal input"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
