import { useState } from "react";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { Award, BookOpen, Clock, Zap } from "lucide-react";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";

const certificates = [
  { id: 1, name: "SkillCraft Technology Internship", type: "Internship", date: "Dec 2025", issuer: "SkillCraft Technology", category: "internship" },
  { id: 2, name: "Infosys Springboard", type: "Course", date: "2024", issuer: "Infosys", category: "course" },
  { id: 3, name: "Google AI Cloud Data Analytics", type: "Professional", date: "2024", issuer: "Google", category: "professional" },
  { id: 4, name: "NPTEL Industry 4.0 & IIoT", type: "Professional", date: "2024", issuer: "NPTEL", category: "professional" },
  { id: 5, name: "HackFusion Participation", type: "Hackathon", date: "2026", issuer: "HackFusion", category: "hackathon" },
  { id: 6, name: "TechXcelerate Participation", type: "Hackathon", date: "2026", issuer: "TechXcelerate", category: "hackathon" },
  { id: 7, name: "Generative AI Mastermind", type: "Course", date: "2025", issuer: "Mastermind", category: "course" },
];

const categoryColors: Record<string, string> = {
  internship: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  course: "bg-green-500/20 text-green-400 border-green-500/30",
  professional: "bg-orange-500/20 text-orange-400 border-orange-500/30",
  hackathon: "bg-purple-500/20 text-purple-400 border-purple-500/30"
};

export function Certificates() {
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");

  const filteredCerts = certificates.filter(c => {
    const matchesFilter = filter === "All" || c.type === filter;
    const matchesSearch = c.name.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <section id="certificates" className="py-24 relative">
      <div className="container mx-auto px-6 md:px-12">
        <AnimatedSection className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/10 border border-secondary/20 mb-6">
            <Award className="w-3.5 h-3.5 text-secondary" />
            <span className="text-xs font-bold text-secondary uppercase tracking-wider">Credentials & Achievements</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold font-heading text-white leading-tight mb-4">
            Certificates
          </h2>
        </AnimatedSection>

        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12">
          <div className="flex flex-wrap justify-center gap-2">
            {["All", "Internships", "Courses", "Hackathons", "Professional"].map(tab => {
              const val = tab.replace(/s$/, ""); // Basic plural handling
              const actualTab = tab === "All" ? "All" : tab === "Professional" ? "Professional" : val;
              return (
                <button
                  key={tab}
                  onClick={() => setFilter(actualTab)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${filter === actualTab ? 'bg-primary text-white' : 'glass text-muted hover:text-white'}`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
          <input 
            type="text" 
            placeholder="Search certificates..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full md:w-64 px-4 py-2 rounded-full glass border border-white/10 text-sm focus:outline-none focus:border-primary text-white"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCerts.map((cert, i) => (
            <AnimatedSection key={cert.id} delay={i * 0.1}>
              <div className="glass p-6 rounded-2xl border border-white/5 hover:border-primary/30 transition-all duration-300 group flex flex-col h-full hover:glow-blue">
                <div className="flex justify-between items-start mb-4">
                  <div className={`px-3 py-1 rounded-full text-xs font-semibold border ${categoryColors[cert.category]}`}>
                    {cert.type}
                  </div>
                  <span className="text-xs text-muted flex items-center gap-1"><Clock className="w-3 h-3" />{cert.date}</span>
                </div>
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-primary transition-colors">{cert.name}</h3>
                <p className="text-sm text-muted mb-6 flex-grow">{cert.issuer}</p>
                
                <Dialog>
                  <DialogTrigger asChild>
                    <button className="w-full py-2.5 rounded-lg border border-white/10 text-sm font-medium text-white hover:bg-white/5 transition-colors">
                      View Certificate
                    </button>
                  </DialogTrigger>
                  <DialogContent className="max-w-3xl glass border-white/10 p-1 flex flex-col items-center justify-center min-h-[50vh]">
                    <div className="p-12 text-center flex flex-col items-center gap-4">
                      <Award className="w-16 h-16 text-primary opacity-50" />
                      <p className="text-xl font-medium text-white">Certificate image will be displayed here</p>
                      <p className="text-muted">{cert.name}</p>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </AnimatedSection>
          ))}
          {filteredCerts.length === 0 && (
            <div className="col-span-full py-12 text-center text-muted">
              No certificates found matching your criteria.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}