import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { motion } from "framer-motion";
import { Lock } from "lucide-react";

export function Projects() {
  return (
    <section id="projects" className="py-24 relative">
      <div className="container mx-auto px-6 md:px-12">
        <AnimatedSection className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/10 border border-secondary/20 mb-6">
            <Lock className="w-3.5 h-3.5 text-secondary" />
            <span className="text-xs font-bold text-secondary uppercase tracking-wider">Coming in Phase 2</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold font-heading text-white leading-tight mb-4">
            Curated Builds
          </h2>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            A selection of intelligent systems, machine learning models, and scalable backends currently being prepared for showcase.
          </p>
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-8">
          {[1, 2, 3].map((i) => (
            <AnimatedSection key={i} delay={0.1 * i}>
              <div className="glass rounded-2xl border border-white/5 overflow-hidden group h-[400px] flex flex-col relative">
                {/* Shimmer Effect */}
                <motion.div 
                  className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/5 to-transparent z-10"
                  animate={{ translateX: ["-100%", "200%"] }}
                  transition={{ duration: 2.5, repeat: Infinity, ease: "linear", delay: i * 0.2 }}
                />
                
                {/* Image Placeholder */}
                <div className="h-48 bg-white/5 w-full border-b border-white/5 flex items-center justify-center">
                  <div className="w-16 h-16 rounded-xl bg-white/5 flex items-center justify-center">
                    <svg className="w-6 h-6 text-white/20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                </div>

                {/* Content Placeholder */}
                <div className="p-6 flex flex-col flex-grow">
                  <div className="w-1/3 h-4 bg-white/10 rounded-full mb-4" />
                  <div className="w-3/4 h-6 bg-white/20 rounded-full mb-6" />
                  <div className="space-y-3 mb-auto">
                    <div className="w-full h-3 bg-white/5 rounded-full" />
                    <div className="w-5/6 h-3 bg-white/5 rounded-full" />
                  </div>
                  <div className="flex gap-2 mt-6">
                    <div className="w-16 h-6 bg-white/5 rounded-md" />
                    <div className="w-20 h-6 bg-white/5 rounded-md" />
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
