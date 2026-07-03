import { motion } from "framer-motion";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { Users, Star, Zap, Code, Brain } from "lucide-react";

const achievements = [
  {
    title: "Core Organizer — Jignaasa",
    description: "Managed logistics and guest hospitality during Vijayawada Utsav cultural event.",
    icon: Users,
    color: "border-primary"
  },
  {
    title: "Core Commander — State Youth Festival",
    description: "Led a 10-member event management team for state-level youth festival.",
    icon: Star,
    color: "border-secondary"
  },
  {
    title: "HackFusion 2K26 — Hackathon Participant",
    description: "Competed in inter-college hackathon developing AI-powered solutions.",
    icon: Zap,
    color: "border-primary"
  },
  {
    title: "TechXcelerate Hackathon — Participant",
    description: "Participated in technical innovation hackathon.",
    icon: Code,
    color: "border-secondary"
  },
  {
    title: "Generative AI Mastermind — Masterclass Completed",
    description: "Completed advanced Generative AI masterclass certification.",
    icon: Brain,
    color: "border-primary"
  }
];

export function Achievements() {
  return (
    <section id="achievements" className="py-24 relative">
      <div className="container mx-auto px-6 md:px-12">
        <AnimatedSection className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <span className="text-xs font-bold text-primary uppercase tracking-wider">Leadership & Recognition</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold font-heading text-white leading-tight mb-4">
            Achievements
          </h2>
        </AnimatedSection>

        <div className="max-w-4xl mx-auto relative">
          {/* Vertical line */}
          <motion.div 
            className="absolute left-[27px] md:left-1/2 top-0 bottom-0 w-0.5 bg-white/10 origin-top"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
          />

          <div className="space-y-12 relative z-10">
            {achievements.map((item, i) => {
              const isEven = i % 2 === 0;
              const Icon = item.icon;
              return (
                <AnimatedSection key={i} delay={i * 0.2}>
                  <div className={`flex flex-col md:flex-row gap-8 items-start md:items-center ${isEven ? 'md:flex-row-reverse' : ''}`}>
                    {/* Empty space for alternating layout */}
                    <div className="hidden md:block md:w-1/2" />
                    
                    {/* Icon container */}
                    <div className="absolute left-0 md:left-1/2 -translate-x-1/2 w-14 h-14 rounded-full bg-background border-4 border-background flex items-center justify-center z-10">
                      <div className="w-full h-full rounded-full bg-primary/20 flex items-center justify-center text-primary">
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>

                    {/* Card */}
                    <div className={`w-full pl-20 md:pl-0 md:w-1/2 ${isEven ? 'md:pr-16' : 'md:pl-16'}`}>
                      <div className={`glass p-6 rounded-2xl border-l-4 ${item.color} hover:glow-blue transition-all duration-300 hover:-translate-y-1`}>
                        <h3 className="text-xl font-heading font-bold text-white mb-2">{item.title.split(' — ')[0]}</h3>
                        <div className="text-primary text-sm font-medium mb-3">{item.title.split(' — ')[1]}</div>
                        <p className="text-muted text-sm">{item.description}</p>
                      </div>
                    </div>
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