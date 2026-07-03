import { motion, useScroll, useSpring } from "framer-motion";
import { NeuralBackground } from "@/components/background/NeuralBackground";
import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Experience } from "@/components/sections/Experience";
import { Education } from "@/components/sections/Education";
import { Achievements } from "@/components/sections/Achievements";
import { Projects } from "@/components/sections/Projects";
import { Certificates } from "@/components/sections/Certificates";
import { GitHub } from "@/components/sections/GitHub";
import { RecruiterDashboard } from "@/components/sections/RecruiterDashboard";
import { Blog } from "@/components/sections/Blog";
import { ResumeTimeline } from "@/components/sections/ResumeTimeline";
import { VisitorAnalytics } from "@/components/sections/VisitorAnalytics";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";
import { AIAssistant } from "@/components/ai/AIAssistant";
import { Terminal } from "@/components/terminal/Terminal";
import { SettingsDrawer } from "@/components/ui/SettingsDrawer";
import { GlobalSearch } from "@/components/ui/GlobalSearch";

export default function Home() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <main className="relative min-h-screen bg-background text-foreground overflow-hidden selection:bg-primary/30 selection:text-white">
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-secondary origin-left z-[100]"
        style={{ scaleX }}
      />

      {/* Neural Network Background */}
      <NeuralBackground />

      <Navbar />

      {/* Floating UI */}
      <GlobalSearch />
      <SettingsDrawer />
      <AIAssistant />
      <Terminal />

      {/* Page Sections */}
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Education />
      <Achievements />
      <Projects />
      <Certificates />
      <GitHub />
      <RecruiterDashboard />
      <Blog />
      <ResumeTimeline />
      <VisitorAnalytics />
      <Contact />
      <Footer />
    </main>
  );
}
