import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { motion } from "framer-motion";
import { MapPin, Mail, Download, Github, Linkedin, Briefcase, GraduationCap, CheckCircle } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { useToast } from "@/hooks/use-toast";

const keySkills = ["Python", "Machine Learning", "FastAPI", "TensorFlow", "Redis", "Docker", "FAISS", "Data Science", "Scikit-learn", "Apache Airflow", "Pandas", "NumPy"];

export function RecruiterDashboard() {
  const { toast } = useToast();

  const handleDownload = () => {
    toast({ title: "Downloading Resume...", description: "Your download will begin shortly." });
  };

  return (
    <section id="recruiter" className="py-24 relative">
      <div className="container mx-auto px-6 md:px-12">
        <AnimatedSection className="text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-[1px] w-12 bg-primary" />
            <span className="text-primary font-mono text-sm tracking-wider uppercase">Hire Me</span>
            <div className="h-[1px] w-12 bg-primary" />
          </div>
          <h2 className="text-3xl md:text-5xl font-bold font-heading text-white leading-tight mb-4">Recruiter Dashboard</h2>
          <p className="text-muted text-lg max-w-2xl mx-auto">Everything a recruiter or hiring manager needs in one place.</p>
        </AnimatedSection>

        <div className="grid md:grid-cols-5 gap-6">
          {/* Left Panel */}
          <AnimatedSection className="md:col-span-2">
            <div className="glass rounded-2xl border border-white/10 p-6 h-full">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="font-heading font-semibold text-white">Available for Opportunities</span>
              </div>
              <div className="space-y-3 mb-6">
                {["Open to Internship", "Open to Full-Time"].map(status => (
                  <div key={status} className="flex items-center gap-3 px-4 py-3 glass rounded-xl border border-green-500/20">
                    <CheckCircle className="w-4 h-4 text-green-400 shrink-0" />
                    <span className="text-white text-sm font-medium">{status}</span>
                  </div>
                ))}
              </div>
              <div className="space-y-3 mb-6 text-sm text-muted">
                <div className="flex items-center gap-3"><MapPin className="w-4 h-4 text-primary shrink-0" /> Vijayawada, Andhra Pradesh, India</div>
                <div className="flex items-center gap-3"><Mail className="w-4 h-4 text-primary shrink-0" /> karthiktunuguntla000@gmail.com</div>
              </div>
              <div className="flex gap-3 flex-wrap">
                <a href="https://github.com/karthiktunuguntla" target="_blank" rel="noreferrer" className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm hover:bg-white/10 transition-colors text-white">
                  <SiGithub className="w-4 h-4" /> GitHub
                </a>
                <a href="https://www.linkedin.com/in/karthiktunuguntla/" target="_blank" rel="noreferrer" className="flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-sm hover:bg-blue-500/20 transition-colors text-blue-300">
                  <Linkedin className="w-4 h-4" /> LinkedIn
                </a>
                <a href="mailto:karthiktunuguntla000@gmail.com" className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm hover:bg-white/10 transition-colors text-white">
                  <Mail className="w-4 h-4" /> Email
                </a>
              </div>
            </div>
          </AnimatedSection>

          {/* Right Panel */}
          <AnimatedSection className="md:col-span-3" delay={0.1}>
            <div className="glass rounded-2xl border border-white/10 p-6 space-y-6">
              {/* Key Skills */}
              <div>
                <h3 className="font-heading font-semibold text-white mb-3 text-sm uppercase tracking-wider">Key Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {keySkills.map(s => (
                    <motion.span key={s} whileHover={{ scale: 1.05 }} className="px-3 py-1 rounded-full text-xs border bg-primary/10 border-primary/20 text-primary cursor-default">{s}</motion.span>
                  ))}
                </div>
              </div>

              {/* Top Projects */}
              <div>
                <h3 className="font-heading font-semibold text-white mb-3 text-sm uppercase tracking-wider">Top Projects</h3>
                <div className="space-y-2">
                  {[
                    { name: "Context-Aware Neural Recommendation Engine", badge: "Production" },
                    { name: "SentimentLens NLP Dashboard", badge: "Completed" },
                    { name: "Hand Gesture Recognition CNN", badge: "Completed" },
                  ].map(proj => (
                    <div key={proj.name} className="flex items-center justify-between px-4 py-2.5 glass rounded-xl border border-white/5">
                      <span className="text-white text-sm">{proj.name}</span>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-green-500/10 border border-green-500/20 text-green-300 ml-2 shrink-0">{proj.badge}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Education & Experience */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="glass rounded-xl border border-white/5 p-4">
                  <div className="flex items-center gap-2 mb-2"><GraduationCap className="w-4 h-4 text-secondary" /><span className="text-white text-sm font-semibold">Education</span></div>
                  <p className="text-white text-sm">B.Tech — AI & ML</p>
                  <p className="text-muted text-xs">DVR & Dr. HS MIC College</p>
                  <p className="text-muted text-xs">2023–2027 · CGPA 8.43</p>
                </div>
                <div className="glass rounded-xl border border-white/5 p-4">
                  <div className="flex items-center gap-2 mb-2"><Briefcase className="w-4 h-4 text-primary" /><span className="text-white text-sm font-semibold">Experience</span></div>
                  <p className="text-white text-sm">ML Intern — SkillCraft</p>
                  <p className="text-muted text-xs">Dec 2025</p>
                  <p className="text-white text-sm mt-1">DS Intern — Zaalima Dev</p>
                  <p className="text-muted text-xs">May–Aug 2026</p>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>

        {/* Quick Contact */}
        <AnimatedSection delay={0.2} className="mt-6">
          <div className="glass rounded-2xl border border-white/10 p-6 md:p-8">
            <h3 className="font-heading font-semibold text-white mb-6 text-lg">Quick Contact</h3>
            <div className="grid md:grid-cols-3 gap-4 mb-6">
              <div>
                <label className="text-muted text-xs mb-1 block">Name</label>
                <input className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm placeholder:text-white/20 outline-none focus:border-primary/40 transition-colors" placeholder="Your name" />
              </div>
              <div>
                <label className="text-muted text-xs mb-1 block">Email</label>
                <input className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm placeholder:text-white/20 outline-none focus:border-primary/40 transition-colors" placeholder="your@email.com" type="email" />
              </div>
              <div>
                <label className="text-muted text-xs mb-1 block">Message</label>
                <input className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm placeholder:text-white/20 outline-none focus:border-primary/40 transition-colors" placeholder="Your message..." />
              </div>
            </div>
            <div className="flex gap-3 flex-wrap">
              {/* TODO: integrate EmailJS for form submission */}
              <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="px-6 py-2.5 rounded-xl bg-primary text-white text-sm font-medium hover:glow-blue transition-all">
                Send Message
              </motion.button>
              <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={handleDownload} className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm font-medium hover:bg-white/10 transition-all">
                <Download className="w-4 h-4" /> Download Resume
              </motion.button>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
