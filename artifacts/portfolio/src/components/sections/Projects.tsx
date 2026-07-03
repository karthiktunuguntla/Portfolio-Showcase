import { useState } from "react";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { motion, AnimatePresence } from "framer-motion";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { ExternalLink, X, ZoomIn, ZoomOut, Maximize, Download, ChevronDown, ChevronUp, Github } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { Linkedin } from "lucide-react";

const techColors: Record<string, string> = {
  Python: "bg-blue-500/20 text-blue-300 border-blue-500/30",
  FastAPI: "bg-green-500/20 text-green-300 border-green-500/30",
  Redis: "bg-red-500/20 text-red-300 border-red-500/30",
  TensorFlow: "bg-orange-500/20 text-orange-300 border-orange-500/30",
  "Scikit-learn": "bg-yellow-500/20 text-yellow-300 border-yellow-500/30",
  FAISS: "bg-purple-500/20 text-purple-300 border-purple-500/30",
  Docker: "bg-blue-400/20 text-blue-200 border-blue-400/30",
  "Apache Airflow": "bg-pink-500/20 text-pink-300 border-pink-500/30",
  Pandas: "bg-indigo-500/20 text-indigo-300 border-indigo-500/30",
  NumPy: "bg-cyan-500/20 text-cyan-300 border-cyan-500/30",
  Streamlit: "bg-red-400/20 text-red-200 border-red-400/30",
  Transformers: "bg-yellow-400/20 text-yellow-200 border-yellow-400/30",
  HuggingFace: "bg-amber-500/20 text-amber-300 border-amber-500/30",
  Plotly: "bg-violet-500/20 text-violet-300 border-violet-500/30",
  Prophet: "bg-blue-600/20 text-blue-200 border-blue-600/30",
  spaCy: "bg-teal-500/20 text-teal-300 border-teal-500/30",
  NLTK: "bg-green-400/20 text-green-200 border-green-400/30",
  CNN: "bg-purple-400/20 text-purple-200 border-purple-400/30",
  OpenCV: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
};

function TechPill({ tech }: { tech: string }) {
  const cls = techColors[tech] ?? "bg-white/10 text-white/60 border-white/10";
  return (
    <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${cls}`}>{tech}</span>
  );
}

const metrics1 = [
  { value: "317K+", label: "Customers" },
  { value: "61K+", label: "Products" },
  { value: "500K+", label: "Transactions" },
  { value: "150×", label: "Cache Speedup" },
  { value: "5+", label: "REST APIs" },
  { value: "0", label: "Errors in Stress Test" },
];

const techStack1 = [
  { name: "Python", desc: "Core language" },
  { name: "FastAPI", desc: "REST APIs" },
  { name: "Redis", desc: "Caching layer" },
  { name: "TensorFlow", desc: "Neural model" },
  { name: "Scikit-learn", desc: "CF model" },
  { name: "FAISS", desc: "Vector search" },
  { name: "Docker", desc: "Containerization" },
  { name: "Apache Airflow", desc: "Retraining pipeline" },
  { name: "Pandas", desc: "Data processing" },
  { name: "NumPy", desc: "Numerical ops" },
  { name: "Streamlit", desc: "Analytics UI" },
];

const pipeline1 = [
  { title: "User Request", tech: "HTTP", desc: "Client sends a user ID and context to the API.", benefit: "Stateless, scalable entry point." },
  { title: "FastAPI Backend", tech: "FastAPI + Pydantic", desc: "Validates request, checks Redis cache, routes to engine.", benefit: "Sub-ms routing with schema validation." },
  { title: "Hybrid Recommendation Engine", tech: "Python", desc: "Orchestrates Collaborative Filtering + Neural retrieval and merges scores.", benefit: "Best of both paradigms." },
  { title: "Collaborative Filtering", tech: "Scikit-learn", desc: "User-item matrix factorization for preference-based filtering.", benefit: "Personalized, data-efficient." },
  { title: "Neural Two-Tower Model", tech: "TensorFlow", desc: "Encodes user and item into shared embedding space for semantic retrieval.", benefit: "Handles cold-start better than CF alone." },
  { title: "FAISS Retrieval", tech: "FAISS", desc: "Approximate nearest-neighbor search over 60K+ item embeddings.", benefit: "Sub-100ms retrieval at scale." },
  { title: "Redis Cache", tech: "Redis", desc: "Caches top-N results per user with TTL-based expiry.", benefit: "150× speedup on repeat requests." },
  { title: "Recommendation Response", tech: "JSON", desc: "Returns ranked items with explainability scores.", benefit: "Transparent, auditable output." },
];

const apis1 = [
  { method: "GET", endpoint: "/recommend", desc: "Returns personalized product recommendations for a user." },
  { method: "GET", endpoint: "/why-recommended", desc: "Explainability endpoint — explains why items were recommended." },
  { method: "GET", endpoint: "/analytics", desc: "Usage and performance analytics for the recommendation engine." },
  { method: "POST", endpoint: "/retrain-model", desc: "Triggers the Apache Airflow retraining pipeline." },
  { method: "GET", endpoint: "/health", desc: "Health check endpoint for the FastAPI service." },
];

const gallery1 = [
  "Architecture Diagram", "Swagger UI", "Analytics Dashboard", "Docker Setup", "Stress Test Results", "Recommendation Output",
];

function GalleryLightbox({ caption, onClose }: { caption: string; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-[200] bg-black/90 flex items-center justify-center p-8" onClick={onClose}>
      <button className="absolute top-6 right-6 text-white/60 hover:text-white" onClick={onClose}><X className="w-8 h-8" /></button>
      <div className="glass rounded-2xl border border-white/10 p-16 max-w-2xl w-full text-center" onClick={e => e.stopPropagation()}>
        <Maximize className="w-16 h-16 text-primary/40 mx-auto mb-6" />
        <p className="text-white font-heading text-xl font-semibold mb-2">{caption}</p>
        <p className="text-muted text-sm">Screenshot placeholder — image will be added in production.</p>
      </div>
    </div>
  );
}

function PipelineNode({ node, index }: { node: typeof pipeline1[0]; index: number }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative">
      {index > 0 && (
        <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-px h-6 bg-gradient-to-b from-primary/20 to-primary/60" />
      )}
      <motion.div
        className="glass rounded-xl border border-white/10 p-4 cursor-pointer hover:border-primary/40 transition-all"
        whileHover={{ scale: 1.02 }}
        onClick={() => setOpen(!open)}
      >
        <div className="flex items-center justify-between">
          <span className="font-heading font-semibold text-white text-sm">{node.title}</span>
          <div className="flex items-center gap-2">
            <span className="text-xs text-primary px-2 py-0.5 rounded-full bg-primary/10 border border-primary/20">{node.tech}</span>
            {open ? <ChevronUp className="w-4 h-4 text-muted" /> : <ChevronDown className="w-4 h-4 text-muted" />}
          </div>
        </div>
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="pt-3 mt-3 border-t border-white/5 space-y-2">
                <p className="text-muted text-sm">{node.desc}</p>
                <p className="text-green-400/80 text-xs font-medium">{node.benefit}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

function Project1Modal({ onClose }: { onClose: () => void }) {
  const [scale, setScale] = useState(1);
  const [lightbox, setLightbox] = useState<string | null>(null);
  return (
    <div className="text-white">
      {lightbox && <GalleryLightbox caption={lightbox} onClose={() => setLightbox(null)} />}
      {/* Hero */}
      <div className="bg-gradient-to-br from-[#050816] to-[#0B1120] rounded-xl p-8 mb-8 border border-primary/20">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/10 border border-green-500/30 mb-4">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <span className="text-xs font-bold text-green-300 uppercase tracking-wider">Production Project</span>
        </div>
        <h2 className="font-heading font-bold text-2xl md:text-3xl text-white mb-3">Context-Aware Neural Recommendation Engine</h2>
        <p className="text-muted text-base mb-6 max-w-2xl">Production-grade hybrid recommendation system combining Collaborative Filtering and Neural Two-Tower Retrieval.</p>
        <div className="flex flex-wrap gap-3">
          <a href="https://github.com/karthiktunuguntla" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm hover:bg-white/10 transition-colors">
            <SiGithub className="w-4 h-4" /> GitHub
          </a>
          <a href="#architecture-viewer" className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm hover:bg-primary/20 transition-colors">
            <Maximize className="w-4 h-4" /> Architecture
          </a>
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-muted text-sm opacity-60 cursor-not-allowed">
            <ExternalLink className="w-4 h-4" /> Live Demo — Coming Soon
          </span>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
        {metrics1.map(m => (
          <div key={m.label} className="glass rounded-xl border border-white/10 p-4 text-center hover:border-primary/30 hover:glow-blue transition-all">
            <div className="font-heading font-bold text-2xl gradient-text mb-1">{m.value}</div>
            <div className="text-muted text-xs">{m.label}</div>
          </div>
        ))}
      </div>

      {/* Problem & Solution */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <div className="glass rounded-xl border border-white/10 p-6">
          <h3 className="font-heading font-semibold text-white mb-3 text-sm uppercase tracking-wider text-red-400">Problem</h3>
          <p className="text-muted text-sm leading-relaxed">Customers receive generic, non-personalized recommendations. The system needed to handle cold-start users, scale to millions of transactions, and deliver sub-millisecond responses.</p>
        </div>
        <div className="glass rounded-xl border border-white/10 p-6">
          <h3 className="font-heading font-semibold text-white mb-3 text-sm uppercase tracking-wider text-green-400">Solution</h3>
          <p className="text-muted text-sm leading-relaxed">Hybrid engine combining Collaborative Filtering + TensorFlow Two-Tower neural retrieval + FAISS vector search + Redis caching + FastAPI + Apache Airflow automated retraining pipeline.</p>
        </div>
      </div>

      {/* My Contributions */}
      <div className="glass rounded-xl border border-white/10 p-6 mb-8">
        <h3 className="font-heading font-semibold text-white mb-4">My Contributions</h3>
        <div className="flex flex-wrap gap-2">
          {["FastAPI REST APIs","Redis Integration","Analytics APIs","Explainability Endpoint","Docker Integration","Apache Airflow Pipeline","Cold Start Handling","Caching Strategy","Stress Testing","API Optimization"].map(c => (
            <span key={c} className="px-3 py-1 rounded-full text-xs border bg-primary/10 border-primary/20 text-primary">{c}</span>
          ))}
        </div>
      </div>

      {/* Tech Stack */}
      <div className="mb-8">
        <h3 className="font-heading font-semibold text-white mb-4">Technology Stack</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {techStack1.map(t => (
            <motion.div key={t.name} whileHover={{ scale: 1.04, boxShadow: "0 0 15px rgba(59,130,246,0.2)" }} className="glass rounded-xl border border-white/10 p-3 cursor-default transition-all">
              <div className="font-heading font-semibold text-white text-sm mb-1">{t.name}</div>
              <div className="text-muted text-xs">{t.desc}</div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Architecture Viewer */}
      <div id="architecture-viewer" className="glass rounded-xl border border-white/10 p-6 mb-8">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-heading font-semibold text-white">Architecture Diagram</h3>
          <div className="flex items-center gap-2">
            <button onClick={() => setScale(s => Math.max(0.5, s - 0.2))} className="p-1.5 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"><ZoomOut className="w-4 h-4 text-muted" /></button>
            <button onClick={() => setScale(1)} className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors text-xs text-muted">Reset</button>
            <button onClick={() => setScale(s => Math.min(2, s + 0.2))} className="p-1.5 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"><ZoomIn className="w-4 h-4 text-muted" /></button>
          </div>
        </div>
        <div className="overflow-auto rounded-lg bg-[#050816] border border-white/5 p-6" style={{ minHeight: 280 }}>
          <div style={{ transform: `scale(${scale})`, transformOrigin: "top left", transition: "transform 0.2s" }}>
            <div className="flex flex-col items-center gap-2 text-xs font-mono">
              {[
                { label: "User Request", color: "border-blue-500/40 text-blue-300" },
                { label: "FastAPI Backend", color: "border-green-500/40 text-green-300" },
                { label: "Hybrid Recommendation Engine", color: "border-purple-500/40 text-purple-300" },
                { label: "Collaborative Filtering + Neural Two-Tower", color: "border-orange-500/40 text-orange-300" },
                { label: "FAISS Retrieval", color: "border-cyan-500/40 text-cyan-300" },
                { label: "Redis Cache", color: "border-red-500/40 text-red-300" },
                { label: "Recommendation Response", color: "border-blue-400/40 text-blue-200" },
              ].map((node, i) => (
                <div key={node.label} className="flex flex-col items-center">
                  {i > 0 && <div className="w-px h-5 bg-white/20 my-0.5" />}
                  <div className={`px-5 py-2 rounded-lg glass border ${node.color} whitespace-nowrap`}>{node.label}</div>
                </div>
              ))}
              <div className="mt-4 glass rounded-lg border border-pink-500/30 px-4 py-2 text-pink-300 text-xs">
                Apache Airflow — Automated Retraining Loop
              </div>
            </div>
          </div>
        </div>
        <p className="text-muted text-sm mt-4">The system routes each request through a hybrid pipeline — combining matrix-based collaborative filtering with neural embedding retrieval, accelerated by FAISS and cached in Redis for 150× repeat-request speedup.</p>
      </div>

      {/* Interactive Pipeline */}
      <div className="mb-8">
        <h3 className="font-heading font-semibold text-white mb-4">Interactive Pipeline <span className="text-muted text-xs font-normal ml-2">click nodes to expand</span></h3>
        <div className="max-w-xl mx-auto flex flex-col gap-3">
          {pipeline1.map((node, i) => <PipelineNode key={node.title} node={node} index={i} />)}
        </div>
      </div>

      {/* API Endpoints */}
      <div className="mb-8">
        <h3 className="font-heading font-semibold text-white mb-4">API Endpoints</h3>
        <div className="grid md:grid-cols-2 gap-3">
          {apis1.map(api => (
            <motion.div key={api.endpoint} whileHover={{ scale: 1.02 }} className="glass rounded-xl border border-white/10 p-4 hover:border-primary/30 transition-all">
              <div className="flex items-center gap-2 mb-2">
                <span className={`px-2 py-0.5 rounded text-xs font-bold ${api.method === "POST" ? "bg-secondary/20 text-secondary" : "bg-primary/20 text-primary"}`}>{api.method}</span>
                <code className="text-white/80 text-sm font-mono">{api.endpoint}</code>
              </div>
              <p className="text-muted text-xs">{api.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Performance */}
      <div className="glass rounded-xl border border-white/10 p-6 mb-8">
        <h3 className="font-heading font-semibold text-white mb-6">Performance</h3>
        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-sm mb-1"><span className="text-muted">First Request</span><span className="text-white">376ms</span></div>
            <div className="h-3 bg-white/5 rounded-full overflow-hidden"><motion.div initial={{ width: 0 }} whileInView={{ width: "100%" }} transition={{ duration: 1 }} className="h-full bg-gradient-to-r from-red-500 to-orange-400 rounded-full" /></div>
          </div>
          <div>
            <div className="flex justify-between text-sm mb-1"><span className="text-muted">Cached Request</span><span className="text-white">2.5ms</span></div>
            <div className="h-3 bg-white/5 rounded-full overflow-hidden"><motion.div initial={{ width: 0 }} whileInView={{ width: "0.66%" }} transition={{ duration: 1 }} className="h-full bg-gradient-to-r from-green-500 to-emerald-400 rounded-full" /></div>
          </div>
          <div className="mt-4 text-center glass rounded-lg border border-green-500/20 p-3">
            <span className="gradient-text font-heading font-bold text-2xl">150×</span>
            <span className="text-muted text-sm ml-3">speed improvement with Redis caching</span>
          </div>
        </div>
      </div>

      {/* Image Gallery */}
      <div className="mb-8">
        <h3 className="font-heading font-semibold text-white mb-4">Gallery</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {gallery1.map(cap => (
            <motion.div key={cap} whileHover={{ scale: 1.03 }} onClick={() => setLightbox(cap)} className="glass rounded-xl border border-white/10 p-6 flex flex-col items-center justify-center gap-3 cursor-pointer hover:border-primary/30 transition-all min-h-[100px]">
              <Maximize className="w-8 h-8 text-primary/40" />
              <p className="text-muted text-xs text-center">{cap}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Live Demo */}
      <div className="glass rounded-xl border border-white/10 p-6 text-center">
        <h3 className="font-heading font-semibold text-white mb-2">Live Demo</h3>
        <p className="text-muted text-sm mb-4">Deployment planned after final optimization. GitHub repository is available.</p>
        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-muted text-sm">Coming Soon</span>
      </div>
    </div>
  );
}

function Project2Modal() {
  return (
    <div className="text-white">
      <div className="bg-gradient-to-br from-[#050816] to-[#0B1120] rounded-xl p-8 mb-8 border border-secondary/20">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 mb-4">
          <span className="text-xs font-bold text-blue-300 uppercase tracking-wider">Completed</span>
        </div>
        <h2 className="font-heading font-bold text-2xl md:text-3xl text-white mb-3">SentimentLens</h2>
        <p className="text-muted text-base mb-6">Multi-model NLP dashboard combining sentiment analysis, emotion detection, aspect-based analysis, and forecasting.</p>
        <a href="https://github.com/karthiktunuguntla" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm hover:bg-white/10 transition-colors">
          <SiGithub className="w-4 h-4" /> GitHub
        </a>
      </div>
      <div className="glass rounded-xl border border-white/10 p-6 mb-6">
        <h3 className="font-heading font-semibold text-white mb-4">Features</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {["RoBERTa Sentiment","Emotion Detection","Aspect Analysis","Time-series Forecasting","Tweet Explorer","Word Clouds","Interactive Charts","Streamlit Dashboard"].map(f => (
            <div key={f} className="glass rounded-lg border border-white/10 p-3 text-center text-sm text-muted hover:text-white hover:border-secondary/30 transition-all">{f}</div>
          ))}
        </div>
      </div>
      <div className="glass rounded-xl border border-white/10 p-6 mb-6">
        <h3 className="font-heading font-semibold text-white mb-4">Tech Stack</h3>
        <div className="flex flex-wrap gap-2">
          {["Python","Transformers","HuggingFace","Streamlit","Plotly","Prophet","spaCy","NLTK","Pandas"].map(t => <TechPill key={t} tech={t} />)}
        </div>
      </div>
      <div className="glass rounded-xl border border-white/10 p-6">
        <h3 className="font-heading font-semibold text-white mb-3">Results</h3>
        <p className="text-muted text-sm leading-relaxed">Achieved high sentiment classification accuracy using RoBERTa. Aspect-based analysis provides granular insights beyond overall sentiment. Forecasting module predicts sentiment trends using Prophet time-series modeling.</p>
      </div>
    </div>
  );
}

function Project3Modal() {
  return (
    <div className="text-white">
      <div className="bg-gradient-to-br from-[#050816] to-[#0B1120] rounded-xl p-8 mb-8 border border-purple-500/20">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 mb-4">
          <span className="text-xs font-bold text-purple-300 uppercase tracking-wider">Completed</span>
        </div>
        <h2 className="font-heading font-bold text-2xl md:text-3xl text-white mb-3">Hand Gesture Recognition</h2>
        <p className="text-muted text-base mb-6">Real-time CNN-based gesture classification system with dataset augmentation and high accuracy.</p>
        <a href="https://github.com/karthiktunuguntla" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm hover:bg-white/10 transition-colors">
          <SiGithub className="w-4 h-4" /> GitHub
        </a>
      </div>
      <div className="glass rounded-xl border border-white/10 p-6 mb-6">
        <h3 className="font-heading font-semibold text-white mb-4">CNN Architecture</h3>
        <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
          {["Input Image","Conv2D + ReLU","MaxPooling","Conv2D + ReLU","MaxPooling","Flatten","Dense","Dropout","Softmax","Gesture Class"].map((layer, i) => (
            <span key={layer} className="flex items-center gap-2">
              <span className="px-3 py-1.5 glass rounded-lg border border-purple-500/20 text-purple-200">{layer}</span>
              {i < 9 && <span className="text-white/20">→</span>}
            </span>
          ))}
        </div>
      </div>
      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="glass rounded-xl border border-white/10 p-6">
          <h3 className="font-heading font-semibold text-white mb-3">Dataset & Training</h3>
          <p className="text-muted text-sm leading-relaxed">Custom dataset with data augmentation (rotation, flip, zoom). Trained with dropout regularization for generalization across lighting conditions.</p>
        </div>
        <div className="glass rounded-xl border border-white/10 p-6">
          <h3 className="font-heading font-semibold text-white mb-3">Tech Stack</h3>
          <div className="flex flex-wrap gap-2">
            {["Python","TensorFlow","CNN","OpenCV","NumPy"].map(t => <TechPill key={t} tech={t} />)}
          </div>
        </div>
      </div>
      <div className="glass rounded-xl border border-white/10 p-6">
        <h3 className="font-heading font-semibold text-white mb-3">Future Improvements</h3>
        <p className="text-muted text-sm">Real-time webcam integration planned. Transfer learning with MobileNet for improved efficiency on edge devices.</p>
      </div>
    </div>
  );
}

const projects = [
  {
    title: "Context-Aware Neural Recommendation Engine",
    subtitle: "Hybrid ML system combining Collaborative Filtering + Two-Tower Neural Retrieval.",
    status: "Production Project",
    statusColor: "bg-green-500/10 border-green-500/20 text-green-300",
    gradientBorder: "from-blue-500/60 via-primary/40 to-transparent",
    tech: ["Python", "FastAPI", "Redis", "TensorFlow", "FAISS"],
    modal: (onClose: () => void) => <Project1Modal onClose={onClose} />,
  },
  {
    title: "SentimentLens",
    subtitle: "Multi-model NLP dashboard for sentiment, emotion detection, and forecasting.",
    status: "Completed",
    statusColor: "bg-blue-500/10 border-blue-500/20 text-blue-300",
    gradientBorder: "from-secondary/60 via-purple-500/40 to-transparent",
    tech: ["Python", "Transformers", "HuggingFace", "Streamlit", "Plotly"],
    modal: (_: () => void) => <Project2Modal />,
  },
  {
    title: "Hand Gesture Recognition",
    subtitle: "Real-time CNN-based gesture classification with high accuracy.",
    status: "Completed",
    statusColor: "bg-purple-500/10 border-purple-500/20 text-purple-300",
    gradientBorder: "from-teal-500/60 via-cyan-400/40 to-transparent",
    tech: ["Python", "TensorFlow", "CNN", "OpenCV", "NumPy"],
    modal: (_: () => void) => <Project3Modal />,
  },
];

export function Projects() {
  const [openProject, setOpenProject] = useState<number | null>(null);

  return (
    <section id="projects" className="py-24 relative">
      <div className="container mx-auto px-6 md:px-12">
        <AnimatedSection className="text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-[1px] w-12 bg-primary" />
            <span className="text-primary font-mono text-sm tracking-wider uppercase">Portfolio</span>
            <div className="h-[1px] w-12 bg-primary" />
          </div>
          <h2 className="text-3xl md:text-5xl font-bold font-heading text-white leading-tight mb-4">
            Featured Projects
          </h2>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            Production-grade ML systems and AI-powered applications built for real-world impact.
          </p>
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <AnimatedSection key={p.title} delay={0.1 * i}>
              <motion.div
                whileHover={{ scale: 1.02, y: -4 }}
                className="glass rounded-2xl border border-white/5 overflow-hidden group flex flex-col h-full cursor-pointer relative"
                onClick={() => setOpenProject(i)}
              >
                <div className={`h-1 w-full bg-gradient-to-r ${p.gradientBorder}`} />
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex items-start justify-between mb-4">
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${p.statusColor}`}>{p.status}</span>
                  </div>
                  <h3 className="font-heading font-bold text-white text-lg mb-2 group-hover:gradient-text transition-all">{p.title}</h3>
                  <p className="text-muted text-sm mb-5 flex-grow">{p.subtitle}</p>
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {p.tech.map(t => <TechPill key={t} tech={t} />)}
                  </div>
                  <button className="w-full py-2.5 rounded-xl bg-primary/10 border border-primary/20 text-primary text-sm font-medium hover:bg-primary/20 hover:border-primary/40 transition-all group-hover:glow-blue">
                    View Details
                  </button>
                </div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>

      {openProject !== null && (
        <Dialog open={true} onOpenChange={() => setOpenProject(null)}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-[#050816] border-white/10 p-6 md:p-8">
            <button
              onClick={() => setOpenProject(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-colors z-10"
            >
              <X className="w-5 h-5 text-white" />
            </button>
            {projects[openProject].modal(() => setOpenProject(null))}
          </DialogContent>
        </Dialog>
      )}
    </section>
  );
}
