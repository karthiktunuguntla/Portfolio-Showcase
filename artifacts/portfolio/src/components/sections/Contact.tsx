import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { Mail, MapPin, Download, Linkedin } from "lucide-react";
import { SiGithub } from "react-icons/si";

export function Contact() {
  return (
    <section id="contact" className="py-24 relative">
      <div className="container mx-auto px-6 md:px-12">
        <AnimatedSection className="text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-[1px] w-12 bg-primary"></div>
            <span className="text-primary font-mono text-sm tracking-wider uppercase">Get In Touch</span>
            <div className="h-[1px] w-12 bg-primary"></div>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold font-heading text-white leading-tight mb-4">
            Let's build something <span className="gradient-text">together.</span>
          </h2>
        </AnimatedSection>

        <div className="grid md:grid-cols-12 gap-12 max-w-5xl mx-auto">
          
          {/* Form */}
          <AnimatedSection className="md:col-span-7" delay={0.1}>
            <div className="glass rounded-3xl p-8 border border-white/5">
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                {/* TODO: Add EmailJS submission logic */}
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium text-muted">Name</label>
                  <input 
                    type="text" 
                    id="name"
                    className="w-full bg-background/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all placeholder:text-muted/50"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium text-muted">Email</label>
                  <input 
                    type="email" 
                    id="email"
                    className="w-full bg-background/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all placeholder:text-muted/50"
                    placeholder="john@example.com"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium text-muted">Message</label>
                  <textarea 
                    id="message"
                    rows={4}
                    className="w-full bg-background/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all placeholder:text-muted/50 resize-none"
                    placeholder="Hello Karthik, I have an opportunity..."
                  />
                </div>
                <button 
                  type="button"
                  className="w-full bg-primary hover:bg-blue-600 text-white font-medium py-4 rounded-xl transition-all glow-blue hover:-translate-y-1"
                >
                  Send Message
                </button>
              </form>
            </div>
          </AnimatedSection>

          {/* Info */}
          <AnimatedSection className="md:col-span-5 flex flex-col justify-center" delay={0.2}>
            <div className="space-y-10">
              
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center shrink-0 border border-white/10">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="text-white font-medium font-heading text-lg mb-1">Email</h4>
                  <a href="mailto:karthiktunuguntla000@gmail.com" className="text-muted hover:text-primary transition-colors">
                    karthiktunuguntla000@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center shrink-0 border border-white/10">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="text-white font-medium font-heading text-lg mb-1">Location</h4>
                  <p className="text-muted">Vijayawada, Andhra Pradesh, India</p>
                </div>
              </div>

              <div className="pt-6 border-t border-white/10">
                <h4 className="text-white font-medium font-heading text-lg mb-4">Connect</h4>
                <div className="flex gap-4 mb-8">
                  <a href="https://github.com/karthiktunuguntla" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full glass flex items-center justify-center hover:bg-white/10 hover:text-white text-muted transition-all border border-white/5 hover:scale-110">
                    <SiGithub className="w-5 h-5" />
                  </a>
                  <a href="https://www.linkedin.com/in/karthiktunuguntla/" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full glass flex items-center justify-center hover:bg-blue-500/20 hover:text-blue-400 text-muted transition-all border border-white/5 hover:scale-110">
                    <Linkedin className="w-5 h-5" />
                  </a>
                </div>
                
                <a href="#" className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-white/20 text-white font-medium hover:bg-white/5 transition-colors w-full sm:w-auto">
                  <Download className="w-4 h-4" />
                  Download Resume
                </a>
              </div>
              
            </div>
          </AnimatedSection>

        </div>
      </div>
    </section>
  );
}
