import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { motion } from "framer-motion";
import { BookOpen } from "lucide-react";

const categories = ["Machine Learning", "Data Science", "FastAPI", "AI", "NLP", "Recommendation Systems"];

export function Blog() {
  return (
    <section id="blog" className="py-24 relative">
      <div className="container mx-auto px-6 md:px-12">
        <AnimatedSection className="text-center mb-12">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-[1px] w-12 bg-secondary" />
            <span className="text-secondary font-mono text-sm tracking-wider uppercase">Technical Writing</span>
            <div className="h-[1px] w-12 bg-secondary" />
          </div>
          <h2 className="text-3xl md:text-5xl font-bold font-heading text-white leading-tight mb-4">Blog</h2>
          <p className="text-muted text-lg max-w-2xl mx-auto">Technical articles on Machine Learning, Data Science, and AI engineering.</p>
        </AnimatedSection>

        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map(cat => (
            <span key={cat} className="px-3 py-1 rounded-full text-xs border bg-white/5 border-white/10 text-muted cursor-default hover:text-white hover:border-white/20 transition-colors">{cat}</span>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-10">
          {[1, 2, 3].map(i => (
            <AnimatedSection key={i} delay={0.1 * i}>
              <div className="glass rounded-2xl border border-white/5 overflow-hidden h-56 flex flex-col relative">
                <motion.div
                  className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/5 to-transparent"
                  animate={{ translateX: ["-100%", "200%"] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear", delay: i * 0.4 }}
                />
                <div className="p-6 flex flex-col flex-grow">
                  <div className="w-16 h-3 bg-white/10 rounded-full mb-4" />
                  <div className="w-3/4 h-5 bg-white/15 rounded-full mb-3" />
                  <div className="w-full h-3 bg-white/5 rounded-full mb-2" />
                  <div className="w-5/6 h-3 bg-white/5 rounded-full" />
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection delay={0.3}>
          <div className="text-center glass rounded-2xl border border-secondary/20 p-10">
            <BookOpen className="w-12 h-12 text-secondary/40 mx-auto mb-4" />
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/10 border border-secondary/20 text-secondary text-sm font-semibold mb-3">
              Coming Soon
            </span>
            <p className="text-muted text-sm mt-2">Technical articles are being drafted. Check back soon.</p>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
