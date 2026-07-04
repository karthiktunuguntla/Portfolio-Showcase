import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { TypingAnimation } from "@/components/animations/TypingAnimation";
import { motion } from "framer-motion";
import { Download, ChevronDown, ExternalLink, MapPin, Linkedin } from "lucide-react";
import { SiGithub } from "react-icons/si";

export function Hero() {
  return (
    <section id="home" className="relative min-h-[100dvh] flex flex-col justify-center pt-20">
      <div className="container mx-auto px-6 md:px-12 flex flex-col-reverse md:flex-row items-center gap-12 md:gap-8">
        
        {/* Left Column */}
        <AnimatedSection className="flex-1 flex flex-col items-start w-full" delay={0.1}>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20 mb-6">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-xs font-medium text-green-400">Available for opportunities</span>
          </div>

          <motion.h1 
            className="text-5xl md:text-6xl lg:text-7xl font-bold font-heading text-white tracking-tight mb-4 leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Karthik Tunuguntla
          </motion.h1>
          
          <motion.h2 
            className="text-xl md:text-2xl font-medium gradient-text mb-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            Aspiring Data Scientist | Machine Learning Engineer
          </motion.h2>

          <motion.p 
            className="text-base md:text-lg text-muted max-w-xl mb-6 leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            Building intelligent, data-driven solutions through Machine Learning, Data Science, and Artificial Intelligence.
          </motion.p>

          <div className="text-lg md:text-xl font-mono text-white mb-10 h-8">
            <span className="text-muted">I build with </span>
            <TypingAnimation 
              texts={[
                "Python", 
                "Machine Learning", 
                "FastAPI", 
                "TensorFlow", 
                "Artificial Intelligence", 
                "Data Science"
              ]} 
            />
          </div>

          <motion.div 
            className="flex flex-wrap items-center gap-4 mb-10"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <a href="#" className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-primary text-white font-medium hover:bg-blue-600 transition-colors glow-blue group">
              <Download className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
              Download Resume
            </a>
            <a href="#projects" className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-border text-white font-medium hover:bg-white/5 transition-colors">
              View Projects
            </a>
            <a href="#contact" className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-secondary/10 text-secondary border border-secondary/20 hover:bg-secondary/20 hover:glow-purple transition-all font-medium">
              Hire Me
            </a>
          </motion.div>

          <motion.div
            className="flex flex-col gap-4 text-muted text-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            {/* Social + Location row */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              <div className="flex items-center gap-4">
                <a href="https://github.com/karthiktunuguntla" target="_blank" rel="noreferrer" className="hover:text-white transition-colors" aria-label="GitHub">
                  <SiGithub className="w-5 h-5" />
                </a>
                <a href="https://www.linkedin.com/in/karthiktunuguntla/" target="_blank" rel="noreferrer" className="hover:text-white transition-colors" aria-label="LinkedIn">
                  <Linkedin className="w-5 h-5" />
                </a>
                <a href="mailto:karthiktunuguntla000@gmail.com" className="hover:text-white transition-colors" aria-label="Email">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                </a>
              </div>
              <div className="hidden sm:block w-1 h-1 rounded-full bg-border" />
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>Vijayawada, India</span>
              </div>
            </div>

            {/* Recruiter at-a-glance metrics */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-1">
              {[
                { value: "2", label: "Internships" },
                { value: "8.43", label: "CGPA" },
                { value: "3", label: "ML Projects" },
                { value: "8+", label: "Certificates" },
              ].map((m, i) => (
                <div key={m.label} className="flex items-center gap-1.5">
                  {i > 0 && <span className="text-white/10 text-xs mr-2">·</span>}
                  <span className="text-white font-heading font-semibold text-sm">{m.value}</span>
                  <span className="text-white/35 text-xs">{m.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatedSection>

        {/* Right Column - Profile Visual */}
        <AnimatedSection className="w-full md:w-1/2 flex justify-center md:justify-end items-center" delay={0.3}>
          <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 flex items-center justify-center group">
            {/* Background Glow */}
            <div className="absolute inset-0 bg-primary/20 rounded-full blur-[100px] group-hover:bg-primary/30 transition-colors duration-500" />
            
            {/* Animated Gradient Rings */}
            <motion.div 
              className="absolute inset-0 rounded-[2rem] md:rounded-[3rem] border border-primary/30"
              animate={{ rotate: 360, scale: [1, 1.02, 1] }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            />
            <motion.div 
              className="absolute inset-2 rounded-[2rem] md:rounded-[3rem] border border-secondary/30"
              animate={{ rotate: -360, scale: [1, 1.05, 1] }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            />

            {/* Main Glass Card (Avatar Placeholder) */}
            <motion.div 
              className="relative w-[90%] h-[90%] glass rounded-[2rem] md:rounded-[3rem] flex items-center justify-center overflow-hidden z-10 border border-white/10"
              animate={{ y: [-5, 5, -5] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10" />
              <span className="font-heading font-bold text-6xl md:text-8xl text-white/80 tracking-tighter mix-blend-overlay">KT</span>
            </motion.div>
          </div>
        </AnimatedSection>
        
      </div>

      <motion.div 
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <a href="#about">
          <ChevronDown className="w-6 h-6 opacity-50 hover:opacity-100 hover:text-primary transition-all" />
        </a>
      </motion.div>
    </section>
  );
}
