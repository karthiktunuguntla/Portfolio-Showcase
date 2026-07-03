import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { GraduationCap } from "lucide-react";
import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

export function Education() {
  const chartRef = useRef(null);
  const isInView = useInView(chartRef, { once: true });
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (isInView) {
      // 8.43 / 10 = 84.3%
      const timer = setTimeout(() => setProgress(84.3), 500);
      return () => clearTimeout(timer);
    }
  }, [isInView]);

  return (
    <section id="education" className="py-24 relative">
      <div className="container mx-auto px-6 md:px-12">
        <AnimatedSection className="mb-16 text-center">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-[1px] w-12 bg-primary"></div>
            <span className="text-primary font-mono text-sm tracking-wider uppercase">Academic Background</span>
            <div className="h-[1px] w-12 bg-primary"></div>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold font-heading text-white leading-tight">
            Education
          </h2>
        </AnimatedSection>

        <AnimatedSection delay={0.2} className="max-w-4xl mx-auto">
          <div className="glass rounded-3xl p-8 md:p-12 border border-white/5 relative overflow-hidden group">
            {/* Background Glow */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[100px] group-hover:bg-primary/20 transition-colors" />
            
            <div className="grid md:grid-cols-3 gap-8 items-center relative z-10">
              
              {/* Info Column */}
              <div className="md:col-span-2">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mb-6 border border-primary/30">
                  <GraduationCap className="w-6 h-6 text-primary" />
                </div>
                
                <h3 className="text-2xl md:text-3xl font-bold font-heading text-white mb-2">
                  Bachelor of Technology
                </h3>
                <h4 className="text-lg text-primary font-medium mb-6">
                  Artificial Intelligence & Machine Learning
                </h4>
                
                <div className="space-y-4">
                  <div className="flex flex-col">
                    <span className="text-sm font-mono text-muted uppercase tracking-wider mb-1">Institution</span>
                    <span className="text-white">DVR & Dr. HS MIC College of Technology</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-mono text-muted uppercase tracking-wider mb-1">Duration</span>
                    <span className="text-white">2023 – 2027</span>
                  </div>
                </div>
              </div>

              {/* CGPA Column */}
              <div className="md:col-span-1 flex flex-col items-center justify-center py-6 md:border-l border-white/10 border-t md:border-t-0 mt-6 md:mt-0">
                <div ref={chartRef} className="relative w-40 h-40 flex items-center justify-center">
                  {/* SVG Circle for CGPA */}
                  <svg className="w-full h-full transform -rotate-90">
                    <circle
                      cx="80"
                      cy="80"
                      r="70"
                      stroke="currentColor"
                      strokeWidth="8"
                      fill="transparent"
                      className="text-white/5"
                    />
                    <motion.circle
                      cx="80"
                      cy="80"
                      r="70"
                      stroke="currentColor"
                      strokeWidth="8"
                      fill="transparent"
                      strokeLinecap="round"
                      className="text-primary glow-blue"
                      strokeDasharray="439.8"
                      initial={{ strokeDashoffset: 439.8 }}
                      animate={{ strokeDashoffset: 439.8 - (439.8 * progress) / 100 }}
                      transition={{ duration: 2, ease: "easeOut" }}
                    />
                  </svg>
                  <div className="absolute flex flex-col items-center justify-center">
                    <span className="text-4xl font-heading font-bold text-white">8.43</span>
                    <span className="text-xs text-muted font-mono uppercase tracking-widest mt-1">/ 10</span>
                  </div>
                </div>
                <div className="mt-6 text-sm font-medium text-muted uppercase tracking-widest text-center">
                  Cumulative GPA
                </div>
              </div>

            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
