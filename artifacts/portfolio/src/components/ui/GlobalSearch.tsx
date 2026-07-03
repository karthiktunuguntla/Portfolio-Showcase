import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X, ArrowRight } from "lucide-react";

interface SearchResult {
  title: string;
  subtitle: string;
  section: string;
  href: string;
  tag: string;
}

const searchData: SearchResult[] = [
  { title: "Context-Aware Neural Recommendation Engine", subtitle: "FastAPI, Redis, TensorFlow, FAISS, Docker, Airflow", section: "projects", href: "#projects", tag: "Project" },
  { title: "SentimentLens NLP Dashboard", subtitle: "RoBERTa, HuggingFace, Streamlit, Plotly, Prophet", section: "projects", href: "#projects", tag: "Project" },
  { title: "Hand Gesture Recognition", subtitle: "TensorFlow CNN, OpenCV, NumPy", section: "projects", href: "#projects", tag: "Project" },
  { title: "Python", subtitle: "Core programming language for ML & backend", section: "skills", href: "#skills", tag: "Skill" },
  { title: "FastAPI", subtitle: "REST API framework used in production", section: "skills", href: "#skills", tag: "Skill" },
  { title: "TensorFlow", subtitle: "Deep learning framework — Two-Tower Neural model", section: "skills", href: "#skills", tag: "Skill" },
  { title: "Redis", subtitle: "Caching layer — 150× speedup on repeat requests", section: "skills", href: "#skills", tag: "Skill" },
  { title: "FAISS", subtitle: "Vector similarity search for recommendation retrieval", section: "skills", href: "#skills", tag: "Skill" },
  { title: "Docker", subtitle: "Containerization for production ML services", section: "skills", href: "#skills", tag: "Skill" },
  { title: "Machine Learning Intern @ SkillCraft", subtitle: "December 2025 — 95%+ accuracy models", section: "experience", href: "#experience", tag: "Experience" },
  { title: "Data Science Intern @ Zaalima Development", subtitle: "May 2026 — Recommendation APIs", section: "experience", href: "#experience", tag: "Experience" },
  { title: "B.Tech AI & ML — DVR & Dr. HS MIC College", subtitle: "2023–2027 | CGPA 8.43", section: "education", href: "#education", tag: "Education" },
  { title: "Machine Learning Specialization", subtitle: "Coursera certification", section: "certificates", href: "#certificates", tag: "Certificate" },
  { title: "Deep Learning Specialization", subtitle: "deeplearning.ai", section: "certificates", href: "#certificates", tag: "Certificate" },
  { title: "317K+ Customers Served", subtitle: "Production recommendation engine metric", section: "achievements", href: "#achievements", tag: "Achievement" },
  { title: "Contact Karthik", subtitle: "karthiktunuguntla000@gmail.com", section: "contact", href: "#contact", tag: "Contact" },
  { title: "Hire Me / Recruiter View", subtitle: "Professional summary, resume download, availability", section: "recruiter", href: "#recruiter", tag: "Recruiter" },
];

const tagColors: Record<string, string> = {
  Project: "bg-primary/10 text-primary border-primary/20",
  Skill: "bg-green-500/10 text-green-300 border-green-500/20",
  Experience: "bg-orange-500/10 text-orange-300 border-orange-500/20",
  Education: "bg-blue-500/10 text-blue-300 border-blue-500/20",
  Certificate: "bg-purple-500/10 text-purple-300 border-purple-500/20",
  Achievement: "bg-yellow-500/10 text-yellow-300 border-yellow-500/20",
  Contact: "bg-pink-500/10 text-pink-300 border-pink-500/20",
  Recruiter: "bg-teal-500/10 text-teal-300 border-teal-500/20",
};

export function GlobalSearch() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const results = query.trim().length < 1 ? [] : searchData.filter(d =>
    `${d.title} ${d.subtitle} ${d.tag} ${d.section}`.toLowerCase().includes(query.toLowerCase())
  ).slice(0, 8);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setOpen(o => !o);
      }
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 100);
    else { setQuery(""); setSelected(0); }
  }, [open]);

  useEffect(() => { setSelected(0); }, [query]);

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setSelected(s => Math.min(s + 1, results.length - 1)); }
    if (e.key === "ArrowUp") { e.preventDefault(); setSelected(s => Math.max(s - 1, 0)); }
    if (e.key === "Enter" && results[selected]) navigate(results[selected]);
  };

  const navigate = (r: SearchResult) => {
    setOpen(false);
    setTimeout(() => {
      const el = document.querySelector(r.href);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  return (
    <>
      {/* Trigger */}
      <motion.button
        onClick={() => setOpen(true)}
        className="fixed top-20 right-16 z-[70] flex items-center gap-2 px-3 py-2 rounded-xl glass border border-white/10 hover:border-white/20 transition-all"
        whileHover={{ scale: 1.02 }}
        aria-label="Global search"
        title="Search (Ctrl+K)"
      >
        <Search className="w-3.5 h-3.5 text-muted" />
        <span className="text-muted text-xs hidden sm:block">Search</span>
        <kbd className="hidden sm:block px-1.5 py-0.5 rounded text-[10px] bg-white/5 border border-white/10 text-muted/60">⌘K</kbd>
      </motion.button>

      {/* Modal */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[95] bg-black/60 backdrop-blur-sm"
              onClick={() => setOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.97 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="fixed top-[15%] left-1/2 -translate-x-1/2 z-[96] w-full max-w-xl mx-4"
            >
              <div className="glass rounded-2xl border border-white/10 overflow-hidden shadow-2xl">
                {/* Search Input */}
                <div className="flex items-center gap-3 px-4 py-4 border-b border-white/10">
                  <Search className="w-5 h-5 text-muted shrink-0" />
                  <input
                    ref={inputRef}
                    value={query}
                    onChange={e => setQuery(e.target.value)}
                    onKeyDown={handleKey}
                    placeholder="Search projects, skills, experience..."
                    className="flex-1 bg-transparent text-white text-sm outline-none placeholder:text-white/25"
                    aria-label="Search"
                  />
                  {query && (
                    <button onClick={() => setQuery("")} className="text-muted hover:text-white transition-colors">
                      <X className="w-4 h-4" />
                    </button>
                  )}
                  <kbd className="px-2 py-1 rounded text-xs bg-white/5 border border-white/10 text-muted/60">ESC</kbd>
                </div>

                {/* Results */}
                {results.length > 0 && (
                  <div className="max-h-80 overflow-y-auto py-2">
                    {results.map((r, i) => (
                      <motion.button
                        key={r.title}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.03 }}
                        onClick={() => navigate(r)}
                        className={`w-full flex items-center gap-3 px-4 py-3 hover:bg-white/5 transition-colors text-left ${selected === i ? "bg-white/5" : ""}`}
                      >
                        <div className="flex-1 min-w-0">
                          <p className="text-white text-sm font-medium truncate">{r.title}</p>
                          <p className="text-muted text-xs truncate mt-0.5">{r.subtitle}</p>
                        </div>
                        <span className={`shrink-0 px-2 py-0.5 rounded-full text-[10px] border ${tagColors[r.tag] ?? "bg-white/5 text-muted border-white/10"}`}>{r.tag}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-muted shrink-0" />
                      </motion.button>
                    ))}
                  </div>
                )}

                {query.trim() && results.length === 0 && (
                  <div className="py-10 text-center text-muted text-sm">No results for "{query}"</div>
                )}

                {!query.trim() && (
                  <div className="px-4 py-4">
                    <p className="text-muted text-xs mb-3">Quick nav:</p>
                    <div className="flex flex-wrap gap-2">
                      {["projects", "skills", "experience", "education", "certificates", "contact"].map(s => (
                        <button key={s} onClick={() => setQuery(s)} className="px-3 py-1 rounded-full text-xs border bg-white/5 border-white/10 text-muted hover:text-white hover:border-white/20 transition-colors capitalize">{s}</button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
