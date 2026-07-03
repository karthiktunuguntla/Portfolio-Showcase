import { Linkedin } from "lucide-react";
import { SiGithub } from "react-icons/si";

export function Footer() {
  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="relative bg-background pt-16 pb-8 border-t border-white/5">
      {/* Animated Divider */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-50" />
      
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-3 gap-8 items-center mb-12">
          
          {/* Brand */}
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold font-heading text-white mb-2">Karthik Tunuguntla</h3>
            <p className="text-muted text-sm">Turning Data into Intelligent Solutions.</p>
          </div>

          {/* Quick Links */}
          <div className="flex justify-center gap-6">
            <a href="#about" onClick={(e) => scrollTo(e, "#about")} className="text-sm text-muted hover:text-white transition-colors">About</a>
            <a href="#skills" onClick={(e) => scrollTo(e, "#skills")} className="text-sm text-muted hover:text-white transition-colors">Skills</a>
            <a href="#projects" onClick={(e) => scrollTo(e, "#projects")} className="text-sm text-muted hover:text-white transition-colors">Projects</a>
            <a href="#contact" onClick={(e) => scrollTo(e, "#contact")} className="text-sm text-muted hover:text-white transition-colors">Contact</a>
          </div>

          {/* Socials */}
          <div className="flex justify-center md:justify-end gap-4">
            <a href="https://github.com/karthiktunuguntla" target="_blank" rel="noreferrer" className="text-muted hover:text-white transition-colors">
              <SiGithub className="w-5 h-5" />
            </a>
            <a href="https://www.linkedin.com/in/karthiktunuguntla/" target="_blank" rel="noreferrer" className="text-muted hover:text-blue-400 transition-colors">
              <Linkedin className="w-5 h-5" />
            </a>
          </div>
          
        </div>
        
        <div className="text-center border-t border-white/5 pt-8">
          <p className="text-xs text-muted/60">
            © {new Date().getFullYear()} Karthik Tunuguntla. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
