import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { motion } from "framer-motion";
import { Brain, Server, Code2, BarChart2, Wrench, Users } from "lucide-react";
import type { ReactNode } from "react";

interface Skill {
  name: string;
  level: "Expert" | "Proficient" | "Familiar";
  note?: string;
}

interface SkillGroup {
  category: string;
  icon: ReactNode;
  color: string;
  border: string;
  highlight?: string;
  skills: Skill[];
}

const levelW = { Expert: 90, Proficient: 70, Familiar: 48 };
const levelGrad = {
  Expert: "from-primary to-secondary",
  Proficient: "from-green-500 to-emerald-400",
  Familiar: "from-white/25 to-white/5",
};
const levelBadge = {
  Expert: "bg-primary/10 text-primary border-primary/20",
  Proficient: "bg-green-500/10 text-green-300 border-green-500/20",
  Familiar: "bg-white/5 text-white/30 border-white/10",
};

const groups: SkillGroup[] = [
  {
    category: "Machine Learning & AI",
    icon: <Brain className="w-5 h-5" />,
    color: "from-purple-500/15 to-fuchsia-500/5",
    border: "border-purple-500/20",
    highlight: "Production-grade ML systems",
    skills: [
      { name: "TensorFlow", level: "Expert", note: "Two-Tower neural model" },
      { name: "Scikit-learn", level: "Expert", note: "Collaborative filtering" },
      { name: "HuggingFace Transformers", level: "Proficient", note: "RoBERTa, NLP" },
      { name: "FAISS", level: "Proficient", note: "61K+ vector search" },
      { name: "CNN", level: "Proficient", note: "Computer vision" },
      { name: "NLP (spaCy / NLTK)", level: "Expert", note: "Sentiment, NER" },
      { name: "Prophet", level: "Familiar", note: "Time-series forecasting" },
    ],
  },
  {
    category: "Backend & APIs",
    icon: <Server className="w-5 h-5" />,
    color: "from-green-500/15 to-emerald-500/5",
    border: "border-green-500/20",
    highlight: "5+ production REST APIs",
    skills: [
      { name: "FastAPI", level: "Expert", note: "5+ REST APIs built" },
      { name: "Redis", level: "Expert", note: "150× speedup achieved" },
      { name: "Docker", level: "Proficient", note: "ML service containers" },
      { name: "Apache Airflow", level: "Proficient", note: "ML retraining pipelines" },
      { name: "Pydantic / REST Design", level: "Expert", note: "Schema validation" },
    ],
  },
  {
    category: "Programming Languages",
    icon: <Code2 className="w-5 h-5" />,
    color: "from-blue-500/15 to-cyan-500/5",
    border: "border-blue-500/20",
    skills: [
      { name: "Python", level: "Expert", note: "Primary language" },
      { name: "SQL", level: "Proficient", note: "Data querying" },
      { name: "JavaScript", level: "Familiar" },
      { name: "TypeScript", level: "Familiar" },
    ],
  },
  {
    category: "Data Science",
    icon: <BarChart2 className="w-5 h-5" />,
    color: "from-orange-500/15 to-amber-500/5",
    border: "border-orange-500/20",
    highlight: "500K+ transaction datasets",
    skills: [
      { name: "Pandas", level: "Expert", note: "Large dataset processing" },
      { name: "NumPy", level: "Expert", note: "Numerical computing" },
      { name: "Plotly", level: "Proficient", note: "Interactive charts" },
      { name: "Streamlit", level: "Proficient", note: "ML dashboards" },
      { name: "EDA & Feature Engineering", level: "Expert" },
      { name: "Model Explainability", level: "Proficient" },
    ],
  },
  {
    category: "Tools & DevOps",
    icon: <Wrench className="w-5 h-5" />,
    color: "from-slate-500/15 to-gray-500/5",
    border: "border-slate-500/20",
    skills: [
      { name: "Git & GitHub", level: "Expert" },
      { name: "VS Code / Jupyter", level: "Expert" },
      { name: "Postman", level: "Proficient", note: "API testing" },
      { name: "Linux Terminal", level: "Proficient" },
    ],
  },
  {
    category: "Soft Skills",
    icon: <Users className="w-5 h-5" />,
    color: "from-pink-500/15 to-rose-500/5",
    border: "border-pink-500/20",
    skills: [
      { name: "Problem Solving", level: "Expert" },
      { name: "Team Collaboration", level: "Expert" },
      { name: "Communication", level: "Proficient" },
      { name: "Continuous Learning", level: "Expert" },
    ],
  },
];

function SkillRow({ skill }: { skill: Skill }) {
  return (
    <motion.div
      whileHover={{ x: 3 }}
      transition={{ duration: 0.12 }}
      className="flex items-center justify-between gap-2 py-2 border-b border-white/5 last:border-0"
    >
      <div className="flex-1 min-w-0">
        <div className="flex items-baseline gap-2 mb-1">
          <span className="text-white/85 text-sm font-medium leading-none">{skill.name}</span>
          {skill.note && (
            <span className="text-white/25 text-[10px] truncate hidden sm:block">{skill.note}</span>
          )}
        </div>
        <div className="h-[3px] bg-white/5 rounded-full overflow-hidden w-24">
          <motion.div
            className={`h-full rounded-full bg-gradient-to-r ${levelGrad[skill.level]}`}
            initial={{ width: 0 }}
            whileInView={{ width: `${levelW[skill.level]}%` }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: "easeOut", delay: 0.05 }}
          />
        </div>
      </div>
      <span className={`shrink-0 text-[10px] px-2 py-0.5 rounded-full font-medium border ${levelBadge[skill.level]}`}>
        {skill.level}
      </span>
    </motion.div>
  );
}

export function Skills() {
  return (
    <section id="skills" className="py-24 relative">
      <div className="container mx-auto px-6 md:px-12">

        <AnimatedSection className="mb-12">
          <div className="flex items-center gap-4 mb-6">
            <div className="h-[1px] w-12 bg-primary" />
            <span className="text-primary font-mono text-sm tracking-wider uppercase">Technical Arsenal</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold font-heading text-white leading-tight">
            Tools I use to build{" "}
            <span className="gradient-text">intelligent systems.</span>
          </h2>
          <p className="text-muted text-lg mt-4 max-w-2xl">
            Every skill here has been applied in a real project or internship — not just tutorials.
          </p>
        </AnimatedSection>

        {/* Top pills — quick visual scan */}
        <AnimatedSection delay={0.08} className="mb-10">
          <div className="flex flex-wrap gap-2">
            {["Python", "TensorFlow", "FastAPI", "Redis", "FAISS", "Docker", "Scikit-learn", "Apache Airflow", "HuggingFace", "Pandas", "spaCy", "NLP"].map(t => (
              <motion.span
                key={t}
                whileHover={{ scale: 1.06, y: -1 }}
                className="px-3 py-1.5 rounded-full text-sm glass border border-white/10 text-white/65 hover:text-white hover:border-primary/30 cursor-default transition-colors"
              >
                {t}
              </motion.span>
            ))}
          </div>
        </AnimatedSection>

        {/* Skill groups */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {groups.map((group, gi) => (
            <AnimatedSection key={group.category} delay={0.05 * gi}>
              <motion.div
                whileHover={{ y: -3 }}
                className={`h-full rounded-2xl border bg-gradient-to-br ${group.color} ${group.border} p-5 transition-all duration-300`}
              >
                {/* Header */}
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center bg-gradient-to-br ${group.color} border ${group.border} text-white/60`}>
                    {group.icon}
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-white text-sm leading-none mb-0.5">
                      {group.category}
                    </h3>
                    {group.highlight && (
                      <span className="text-[10px] text-white/30 font-mono">{group.highlight}</span>
                    )}
                  </div>
                </div>

                {/* Skills */}
                {group.skills.map(skill => <SkillRow key={skill.name} skill={skill} />)}
              </motion.div>
            </AnimatedSection>
          ))}
        </div>

        {/* Legend */}
        <AnimatedSection delay={0.3} className="mt-8">
          <div className="flex flex-wrap items-center gap-x-8 gap-y-2 justify-center">
            <span className="text-white/20 text-xs">Proficiency:</span>
            {[
              { level: "Expert", grad: "from-primary to-secondary", note: "used in production" },
              { level: "Proficient", grad: "from-green-500 to-emerald-400", note: "used in projects" },
              { level: "Familiar", grad: "from-white/25 to-white/5", note: "learning" },
            ].map(l => (
              <div key={l.level} className="flex items-center gap-2">
                <div className={`w-8 h-[3px] rounded-full bg-gradient-to-r ${l.grad}`} />
                <span className="text-white/35 text-xs">{l.level} — {l.note}</span>
              </div>
            ))}
          </div>
        </AnimatedSection>

      </div>
    </section>
  );
}
