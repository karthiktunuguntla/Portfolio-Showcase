import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { motion } from "framer-motion";
import { GraduationCap, Briefcase, Code, Star } from "lucide-react";

const events = [
  { year: "2023", title: "Started B.Tech AI & ML", subtitle: "DVR & Dr. HS MIC College of Technology", desc: "Enrolled in B.Tech program specializing in Artificial Intelligence & Machine Learning.", icon: GraduationCap, color: "text-primary border-primary/40 bg-primary/10", dot: "bg-primary" },
  { year: "Dec 2025", title: "Machine Learning Intern", subtitle: "SkillCraft Technology", desc: "Built ML models with 95%+ accuracy. Feature engineering, data preprocessing, hyperparameter tuning.", icon: Briefcase, color: "text-green-300 border-green-500/40 bg-green-500/10", dot: "bg-green-400" },
  { year: "2025–2026", title: "Context-Aware Neural Recommendation Engine", subtitle: "Personal Project", desc: "Production-grade hybrid recommendation system. FastAPI, Redis, TensorFlow Two-Tower, FAISS, Docker, Apache Airflow.", icon: Code, color: "text-secondary border-secondary/40 bg-secondary/10", dot: "bg-secondary" },
  { year: "May 2026", title: "Data Science & ML Intern", subtitle: "Zaalima Development Pvt. Ltd.", desc: "Ongoing internship. Building recommendation engine REST APIs, analytics, and explainability endpoints.", icon: Briefcase, color: "text-blue-300 border-blue-500/40 bg-blue-500/10", dot: "bg-blue-400" },
  { year: "2026", title: "SentimentLens NLP Dashboard", subtitle: "Personal Project", desc: "Multi-model NLP dashboard: RoBERTa sentiment, emotion detection, aspect analysis, time-series forecasting.", icon: Code, color: "text-secondary border-secondary/40 bg-secondary/10", dot: "bg-secondary" },
  { year: "2027", title: "Expected Graduation", subtitle: "B.Tech — AI & ML", desc: "Completing B.Tech degree with CGPA 8.43. Ready for full-time roles in ML / Data Science.", icon: Star, color: "text-muted border-white/20 bg-white/5", dot: "bg-white/40" },
];

export function ResumeTimeline() {
  return (
    <section id="resume-timeline" className="py-24 relative">
      <div className="container mx-auto px-6 md:px-12">
        <AnimatedSection className="text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-[1px] w-12 bg-primary" />
            <span className="text-primary font-mono text-sm tracking-wider uppercase">Resume Timeline</span>
            <div className="h-[1px] w-12 bg-primary" />
          </div>
          <h2 className="text-3xl md:text-5xl font-bold font-heading text-white leading-tight mb-4">My Journey</h2>
          <p className="text-muted text-lg max-w-2xl mx-auto">A chronological view of education, experience, and projects.</p>
        </AnimatedSection>

        <div className="relative max-w-4xl mx-auto">
          {/* Center line */}
          <motion.div
            className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/60 via-secondary/40 to-white/10 hidden md:block"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            style={{ originY: 0 }}
          />

          <div className="space-y-10">
            {events.map((ev, i) => {
              const Icon = ev.icon;
              const isLeft = i % 2 === 0;
              return (
                <AnimatedSection key={ev.title} delay={i * 0.1}>
                  <div className={`flex items-start gap-6 md:gap-0 ${isLeft ? "md:flex-row" : "md:flex-row-reverse"}`}>
                    {/* Card */}
                    <div className={`flex-1 ${isLeft ? "md:pr-10 md:text-right" : "md:pl-10 md:text-left"} md:max-w-[calc(50%-24px)]`}>
                      <motion.div whileHover={{ scale: 1.02 }} className={`glass rounded-2xl border p-5 ${ev.color} inline-block w-full`}>
                        <div className={`flex items-center gap-3 mb-3 ${isLeft ? "md:justify-end" : "md:justify-start"}`}>
                          <span className="text-xs font-mono text-muted bg-white/5 px-2.5 py-1 rounded-full border border-white/10">{ev.year}</span>
                        </div>
                        <h3 className="font-heading font-bold text-white text-base mb-1">{ev.title}</h3>
                        <p className="text-xs text-muted/80 font-medium mb-2">{ev.subtitle}</p>
                        <p className="text-muted text-sm leading-relaxed">{ev.desc}</p>
                      </motion.div>
                    </div>

                    {/* Dot */}
                    <div className="relative hidden md:flex flex-col items-center shrink-0 z-10" style={{ width: 48 }}>
                      <div className={`w-10 h-10 rounded-full ${ev.color} border flex items-center justify-center`}>
                        <Icon className="w-4 h-4" />
                      </div>
                    </div>

                    {/* Empty opposite */}
                    <div className="flex-1 hidden md:block" />
                  </div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
