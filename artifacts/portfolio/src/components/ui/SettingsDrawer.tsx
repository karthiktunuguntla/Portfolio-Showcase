import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Settings, X, Zap, Eye, Wind } from "lucide-react";
import { useSettings } from "@/context/SettingsContext";

export function SettingsDrawer() {
  const [open, setOpen] = useState(false);
  const { settings, updateSetting } = useSettings();

  return (
    <>
      {/* Trigger Button */}
      <motion.button
        onClick={() => setOpen(true)}
        className="fixed top-20 right-4 z-[70] w-9 h-9 rounded-xl glass border border-white/10 flex items-center justify-center hover:border-white/20 transition-all"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Open Settings"
        title="Settings"
      >
        <Settings className="w-4 h-4 text-muted" />
      </motion.button>

      {/* Backdrop */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[85] bg-black/40 backdrop-blur-sm"
              onClick={() => setOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 300 }}
              className="fixed top-0 right-0 h-full w-72 z-[90] glass border-l border-white/10 p-6 flex flex-col shadow-2xl overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-8">
                <h2 className="font-heading font-semibold text-white">Settings</h2>
                <button onClick={() => setOpen(false)} className="p-1.5 rounded-lg hover:bg-white/10 transition-colors text-muted hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-6 flex-1">
                {/* Reduced Motion */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-white text-sm font-medium">
                    <Wind className="w-4 h-4 text-primary" />
                    Reduced Motion
                  </div>
                  <p className="text-muted text-xs">Minimize animations for better accessibility</p>
                  <button
                    onClick={() => updateSetting("reducedMotion", !settings.reducedMotion)}
                    className={`w-12 h-6 rounded-full transition-colors relative ${settings.reducedMotion ? "bg-primary" : "bg-white/10"}`}
                    role="switch"
                    aria-checked={settings.reducedMotion}
                  >
                    <motion.div
                      animate={{ x: settings.reducedMotion ? 24 : 2 }}
                      transition={{ type: "spring", damping: 20, stiffness: 300 }}
                      className="absolute top-1 w-4 h-4 rounded-full bg-white shadow"
                    />
                  </button>
                </div>

                {/* Show Particles */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-white text-sm font-medium">
                    <Eye className="w-4 h-4 text-secondary" />
                    Background Particles
                  </div>
                  <p className="text-muted text-xs">Show the neural network background animation</p>
                  <button
                    onClick={() => updateSetting("showParticles", !settings.showParticles)}
                    className={`w-12 h-6 rounded-full transition-colors relative ${settings.showParticles ? "bg-primary" : "bg-white/10"}`}
                    role="switch"
                    aria-checked={settings.showParticles}
                  >
                    <motion.div
                      animate={{ x: settings.showParticles ? 24 : 2 }}
                      transition={{ type: "spring", damping: 20, stiffness: 300 }}
                      className="absolute top-1 w-4 h-4 rounded-full bg-white shadow"
                    />
                  </button>
                </div>

                {/* Particle Density */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-white text-sm font-medium">
                    <Zap className="w-4 h-4 text-yellow-400" />
                    Particle Density
                  </div>
                  <p className="text-muted text-xs">Adjust neural network density</p>
                  <div className="flex gap-2">
                    {(["low", "medium", "high"] as const).map(d => (
                      <button
                        key={d}
                        onClick={() => updateSetting("particleDensity", d)}
                        className={`flex-1 py-1.5 rounded-lg text-xs capitalize transition-all border ${
                          settings.particleDensity === d
                            ? "bg-primary/20 border-primary/40 text-primary"
                            : "bg-white/5 border-white/10 text-muted hover:text-white"
                        }`}
                      >
                        {d}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Divider */}
                <div className="h-px bg-white/5" />

                {/* About */}
                <div className="space-y-2">
                  <p className="text-muted text-xs font-medium uppercase tracking-wider">About this portfolio</p>
                  <p className="text-muted text-xs leading-relaxed">Built with React + Vite + TypeScript + Tailwind CSS + Framer Motion. Designed for Karthik Tunuguntla's AI/ML portfolio.</p>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {["React", "Vite", "TypeScript", "Tailwind", "Framer Motion"].map(t => (
                      <span key={t} className="px-2 py-0.5 rounded-full text-[10px] bg-white/5 border border-white/10 text-muted">{t}</span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="mt-8 pt-4 border-t border-white/10">
                <p className="text-muted text-xs text-center">Karthik Tunuguntla © 2026</p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
