import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { CounterCard } from "@/components/animations/CounterCard";

export function About() {
  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-12 gap-12 items-center mb-24">
          
          {/* Visual Left */}
          <AnimatedSection className="md:col-span-5 flex justify-center md:justify-start" delay={0.1}>
            <div className="relative w-64 h-64 md:w-72 md:h-72">
              <div className="absolute inset-0 bg-secondary/10 blur-[80px] rounded-full" />
              <div className="w-full h-full glass rounded-3xl flex items-center justify-center border border-white/5 relative z-10 overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-tl from-secondary/20 to-primary/10 opacity-50 group-hover:opacity-100 transition-opacity duration-500" />
                <span className="font-heading font-bold text-6xl text-white/50">KT</span>
              </div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 glass rounded-xl border border-white/10 flex items-center justify-center z-20 backdrop-blur-xl">
                <div className="text-center">
                  <div className="text-2xl font-bold gradient-text font-heading">AI</div>
                  <div className="text-[10px] text-muted uppercase tracking-widest font-semibold">Native</div>
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* Text Right */}
          <AnimatedSection className="md:col-span-7" delay={0.2}>
            <div className="flex items-center gap-4 mb-6">
              <div className="h-[1px] w-12 bg-primary"></div>
              <span className="text-primary font-mono text-sm tracking-wider uppercase">About Me</span>
            </div>
            
            <h2 className="text-3xl md:text-4xl font-bold font-heading text-white mb-6 leading-tight">
              Passionate about turning data into intelligent solutions
            </h2>
            
            <p className="text-muted text-lg leading-relaxed mb-6">
              I'm an aspiring Data Scientist and Machine Learning Engineer pursuing a B.Tech in AI & ML. I enjoy solving real-world problems using Machine Learning and Data Science while continuously expanding my technical skills.
            </p>
            
            <p className="text-muted text-lg leading-relaxed">
              My goal is to build intelligent AI-powered solutions that create meaningful impact. Whether it's optimizing recommendation engines or building scalable fast APIs, I obsess over performance, precision, and clean code.
            </p>
          </AnimatedSection>
        </div>

        {/* Stats Grid */}
        <AnimatedSection delay={0.3}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            <CounterCard target={3} label="Major Projects" suffix="+" />
            <CounterCard target={2} label="Internships" />
            <CounterCard target={8} label="Certificates" suffix="+" />
            <CounterCard target={8.43} label="CGPA" decimals={2} />
            <div className="col-span-2 md:col-span-4 grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
              <CounterCard target={2} label="Hackathons" />
              <CounterCard target={2027} label="Graduation" />
              <div className="col-span-2 md:col-span-1 glass p-6 rounded-2xl flex flex-col items-center justify-center text-center group hover:glow-blue transition-all duration-300">
                <span className="text-4xl font-heading font-bold text-white mb-2 tracking-tight group-hover:text-primary transition-colors">150×</span>
                <span className="text-muted text-sm font-medium uppercase tracking-wider">Rec API Speedup</span>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
