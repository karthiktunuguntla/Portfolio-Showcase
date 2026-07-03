import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { motion, useScroll, useSpring } from "framer-motion";
import { Briefcase, ExternalLink } from "lucide-react";
import { useRef } from "react";

const experiences = [
  {
    id: 1,
    role: "Data Science & Machine Learning Intern",
    company: "Zaalima Development Pvt. Ltd.",
    duration: "May 2026 – Aug 2026",
    status: "Ongoing",
    isOngoing: true,
    highlights: ["FastAPI", "Redis", "Recommendation Engine", "REST APIs", "Docker", "Apache Airflow", "Analytics", "Cold Start Handling", "Explainability"],
    hasCertificate: false
  },
  {
    id: 2,
    role: "Machine Learning Intern",
    company: "SkillCraft Technology",
    duration: "Dec 2025",
    status: "Completed",
    isOngoing: false,
    highlights: ["Built ML models", "Feature Engineering", "Data Preprocessing", "Hyperparameter Tuning", "95%+ Accuracy"],
    hasCertificate: true
  }
];

export function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <section id="experience" className="py-24 relative">
      <div className="container mx-auto px-6 md:px-12">
        <AnimatedSection className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <div className="h-[1px] w-12 bg-primary"></div>
            <span className="text-primary font-mono text-sm tracking-wider uppercase">Experience</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold font-heading text-white leading-tight">
            Where I've applied my <span className="gradient-text">craft.</span>
          </h2>
        </AnimatedSection>

        <div className="relative" ref={containerRef}>
          {/* Timeline Line */}
          <div className="absolute left-6 md:left-[50%] top-0 bottom-0 w-[2px] bg-white/5 -translate-x-[1px]">
            <motion.div 
              className="absolute top-0 left-0 right-0 bg-gradient-to-b from-primary to-secondary origin-top"
              style={{ scaleY, height: "100%" }}
            />
          </div>

          <div className="space-y-16">
            {experiences.map((exp, idx) => (
              <AnimatedSection 
                key={exp.id} 
                className={`relative flex flex-col md:flex-row items-start ${idx % 2 === 0 ? "md:flex-row-reverse" : ""}`}
                delay={0.1}
              >
                {/* Timeline Dot */}
                <div className="absolute left-6 md:left-1/2 w-4 h-4 rounded-full bg-background border-2 border-primary -translate-x-1/2 mt-6 z-10 glow-blue"></div>

                {/* Content */}
                <div className={`w-full md:w-1/2 pl-16 md:pl-0 ${idx % 2 === 0 ? "md:pl-12" : "md:pr-12 text-left md:text-right"}`}>
                  <div className="glass p-8 rounded-2xl hover:glow-blue transition-shadow duration-300 relative group border border-white/5 hover:border-primary/30">
                    <div className="flex flex-wrap items-center gap-3 mb-4 justify-start md:justify-start">
                      {exp.isOngoing ? (
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20">
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
                          <span className="text-[10px] font-bold text-blue-400 uppercase tracking-wider">{exp.status}</span>
                        </div>
                      ) : (
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20">
                          <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                          <span className="text-[10px] font-bold text-green-400 uppercase tracking-wider">{exp.status}</span>
                        </div>
                      )}
                      <span className="text-sm font-mono text-muted">{exp.duration}</span>
                    </div>

                    <h3 className="text-2xl font-bold font-heading text-white mb-2">{exp.role}</h3>
                    <div className="flex items-center gap-2 text-primary font-medium mb-6 justify-start md:justify-start">
                      <Briefcase className="w-4 h-4" />
                      {exp.company}
                    </div>

                    <div className="flex flex-wrap gap-2 mb-6 justify-start md:justify-start">
                      {exp.highlights.map((highlight, hIdx) => (
                        <span key={hIdx} className="px-3 py-1 text-xs rounded-md bg-white/5 text-muted group-hover:text-white/80 transition-colors">
                          {highlight}
                        </span>
                      ))}
                    </div>

                    {exp.hasCertificate && (
                      <button disabled className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 text-muted border border-white/10 text-sm font-medium cursor-not-allowed opacity-50 transition-colors justify-start md:justify-start">
                        <ExternalLink className="w-4 h-4" />
                        View Certificate (Soon)
                      </button>
                    )}
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
