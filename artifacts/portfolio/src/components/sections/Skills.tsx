import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { motion } from "framer-motion";
import { Brain, Server, Code2, BarChart2, Wrench, Users } from "lucide-react";
import type { ReactNode } from "react";

interface SkillGroup {
  category: string;
  icon: ReactNode;
  color: string;
  border: string;
  skills: string[];
}

const groups: SkillGroup[] = [
  {
    category: "Machine Learning",
    icon: <Brain className="w-5 h-5" />,
    color: "from-purple-500/15 to-fuchsia-500/5",
    border: "border-purple-500/20",
    skills: ["Scikit-learn", "TensorFlow", "Pandas", "NumPy"],
  },
  {
    category: "Backend",
    icon: <Server className="w-5 h-5" />,
    color: "from-green-500/15 to-emerald-500/5",
    border: "border-green-500/20",
    skills: ["FastAPI", "REST APIs"],
  },
  {
    category: "Programming",
    icon: <Code2 className="w-5 h-5" />,
    color: "from-blue-500/15 to-cyan-500/5",
    border: "border-blue-500/20",
    skills: ["Python"],
  },
  {
    category: "Data Science",
    icon: <BarChart2 className="w-5 h-5" />,
    color: "from-orange-500/15 to-amber-500/5",
    border: "border-orange-500/20",
    skills: ["Data Preprocessing", "Feature Engineering", "Data Visualization"],
  },
  {
    category: "Tools",
    icon: <Wrench className="w-5 h-5" />,
    color: "from-slate-500/15 to-gray-500/5",
    border: "border-slate-500/20",
    skills: ["Git", "GitHub", "VS Code", "Postman", "LaTeX"],
  },
  {
    category: "Soft Skills",
    icon: <Users className="w-5 h-5" />,
    color: "from-pink-500/15 to-rose-500/5",
    border: "border-pink-500/20",
    skills: ["Communication", "Leadership", "Problem Solving", "Teamwork"],
  },
];

export function Skills() {
  return (
    <section id="skills" className="py-24 relative">
      <div className="container mx-auto px-6 md:px-12">

        <AnimatedSection className="mb-12">
          <div className="flex items-center gap-4 mb-6">
            <div className="h-[1px] w-12 bg-primary" />
            <span className="text-primary font-mono text-sm tracking-wider uppercase">Technical Skills</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold font-heading text-white leading-tight">
            Technologies I{" "}
            <span className="gradient-text">work with.</span>
          </h2>
          <p className="text-muted text-lg mt-4 max-w-2xl">
            A focused set of tools and technologies applied across real projects and internships.
          </p>
        </AnimatedSection>

        {/* Skill groups grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {groups.map((group, gi) => (
            <AnimatedSection key={group.category} delay={0.05 * gi}>
              <motion.div
                whileHover={{ y: -3 }}
                className={`h-full rounded-2xl border bg-gradient-to-br ${group.color} ${group.border} p-5 transition-all duration-300`}
              >
                {/* Header */}
                <div className="flex items-center gap-3 mb-5">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center bg-gradient-to-br ${group.color} border ${group.border} text-white/60`}>
                    {group.icon}
                  </div>
                  <h3 className="font-heading font-semibold text-white text-sm">{group.category}</h3>
                </div>

                {/* Skill chips */}
                <div className="flex flex-wrap gap-2">
                  {group.skills.map(skill => (
                    <motion.span
                      key={skill}
                      whileHover={{ scale: 1.05, y: -1 }}
                      className="px-3 py-1.5 rounded-lg text-sm glass border border-white/10 text-white/75 hover:text-white hover:border-white/20 cursor-default transition-colors"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>

      </div>
    </section>
  );
}
