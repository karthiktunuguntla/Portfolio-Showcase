import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { motion } from "framer-motion";

const skillsData = [
  {
    category: "Python Ecosystem",
    skills: ["NumPy", "Pandas", "Matplotlib", "Seaborn"],
    color: "from-blue-500/20 to-cyan-500/10"
  },
  {
    category: "Machine Learning",
    skills: ["Scikit-learn", "TensorFlow", "Feature Engineering", "Hyperparameter Tuning"],
    color: "from-purple-500/20 to-fuchsia-500/10"
  },
  {
    category: "Backend & Systems",
    skills: ["FastAPI", "Redis", "Docker", "Apache Airflow"],
    color: "from-green-500/20 to-emerald-500/10"
  },
  {
    category: "Data Science",
    skills: ["Data Preprocessing", "EDA", "Analytics", "Explainability", "Cold Start Handling"],
    color: "from-orange-500/20 to-amber-500/10"
  },
  {
    category: "Tools & DevOps",
    skills: ["Git", "GitHub", "VS Code", "Postman", "LaTeX"],
    color: "from-slate-500/20 to-gray-500/10"
  },
  {
    category: "Soft Skills",
    skills: ["Leadership", "Communication", "Problem Solving", "Teamwork"],
    color: "from-pink-500/20 to-rose-500/10"
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.5 }
  }
};

export function Skills() {
  return (
    <section id="skills" className="py-24 relative">
      <div className="container mx-auto px-6 md:px-12">
        <AnimatedSection className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <div className="h-[1px] w-12 bg-primary"></div>
            <span className="text-primary font-mono text-sm tracking-wider uppercase">Technical Arsenal</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold font-heading text-white leading-tight">
            The tools I use to build <br className="hidden md:block" />
            <span className="gradient-text">intelligent systems.</span>
          </h2>
        </AnimatedSection>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {skillsData.map((group, idx) => (
            <motion.div 
              key={idx}
              variants={cardVariants}
              className="glass p-8 rounded-2xl relative overflow-hidden group hover:-translate-y-1 transition-all duration-300 border border-white/5 hover:border-white/10"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${group.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              
              <h3 className="text-xl font-heading font-semibold text-white mb-6 relative z-10 flex items-center justify-between">
                {group.category}
                <div className="w-8 h-[1px] bg-white/20 group-hover:bg-white/50 transition-colors" />
              </h3>
              
              <div className="flex flex-wrap gap-2 relative z-10">
                {group.skills.map((skill, sIdx) => (
                  <span 
                    key={sIdx}
                    className="px-3 py-1.5 text-sm rounded-md bg-background/50 border border-white/5 text-muted group-hover:text-white transition-colors hover:border-white/20 backdrop-blur-md"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
