import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { BarChart2, Globe, Eye, Clock, Users } from "lucide-react";

const stats = [
  { label: "Visitors", icon: Users },
  { label: "Countries", icon: Globe },
  { label: "Page Views", icon: Eye },
  { label: "Avg. Time on Site", icon: Clock },
  { label: "Returning Visitors", icon: BarChart2 },
];

export function VisitorAnalytics() {
  return (
    <section id="analytics" className="py-24 relative">
      <div className="container mx-auto px-6 md:px-12">
        <AnimatedSection className="text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-[1px] w-12 bg-primary" />
            <span className="text-primary font-mono text-sm tracking-wider uppercase">Visitor Insights</span>
            <div className="h-[1px] w-12 bg-primary" />
          </div>
          <h2 className="text-3xl md:text-5xl font-bold font-heading text-white leading-tight mb-4">Site Analytics</h2>
          <p className="text-muted text-lg max-w-2xl mx-auto">Real-time visitor insights — enabled in production deployment.</p>
        </AnimatedSection>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
          {stats.map(s => {
            const Icon = s.icon;
            return (
              <AnimatedSection key={s.label}>
                <div className="glass rounded-2xl border border-white/10 p-5 text-center hover:border-primary/20 transition-all">
                  <Icon className="w-6 h-6 text-primary/40 mx-auto mb-3" />
                  <div className="font-heading font-bold text-2xl text-white/30 mb-1">—</div>
                  <div className="text-muted text-xs">{s.label}</div>
                </div>
              </AnimatedSection>
            );
          })}
        </div>

        <AnimatedSection delay={0.2}>
          <div className="glass rounded-2xl border border-white/10 p-6 text-center">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-semibold mb-3">
              Enabled in Production
            </span>
            <p className="text-muted text-sm">Analytics powered by Google Analytics and Vercel Analytics — data visible after production deployment.</p>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
