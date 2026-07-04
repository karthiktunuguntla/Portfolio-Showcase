import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { FolderKanban, Award, Briefcase, Trophy, Wrench, User, ExternalLink, TrendingUp, RefreshCw } from "lucide-react";
import { api } from "@/lib/api";

const stats = [
  { key: "projects", label: "Projects", icon: FolderKanban, color: "blue", fetch: api.projects.list },
  { key: "certificates", label: "Certificates", icon: Award, color: "purple", fetch: api.certificates.list },
  { key: "experience", label: "Experience", icon: Briefcase, color: "green", fetch: api.experience.list },
  { key: "achievements", label: "Achievements", icon: Trophy, color: "yellow", fetch: api.achievements.list },
  { key: "skills", label: "Skill Categories", icon: Wrench, color: "pink", fetch: api.skills.list },
];

const colorMap: Record<string, string> = {
  blue: "from-blue-500/20 to-blue-600/10 border-blue-500/30 text-blue-400",
  purple: "from-purple-500/20 to-purple-600/10 border-purple-500/30 text-purple-400",
  green: "from-emerald-500/20 to-emerald-600/10 border-emerald-500/30 text-emerald-400",
  yellow: "from-amber-500/20 to-amber-600/10 border-amber-500/30 text-amber-400",
  pink: "from-pink-500/20 to-pink-600/10 border-pink-500/30 text-pink-400",
};

function StatCard({ label, icon: Icon, color, count }: { label: string; icon: React.ElementType; color: string; count: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`bg-gradient-to-br ${colorMap[color]} border rounded-xl p-5`}
    >
      <div className="flex items-center justify-between mb-3">
        <div className={`w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center ${colorMap[color].split(" ")[3]}`}>
          <Icon className="w-5 h-5" />
        </div>
        <TrendingUp className={`w-4 h-4 opacity-50 ${colorMap[color].split(" ")[3]}`} />
      </div>
      <p className="text-2xl font-bold text-white">{count}</p>
      <p className="text-slate-400 text-sm mt-1">{label}</p>
    </motion.div>
  );
}

export default function Dashboard() {
  const queries = stats.map((s) => useQuery({ queryKey: [s.key], queryFn: s.fetch }));
  const profileQuery = useQuery({ queryKey: ["profile"], queryFn: api.profile.get });

  const profile = profileQuery.data as Record<string, string> | undefined;

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <h1 className="text-2xl font-bold text-white">Dashboard</h1>
        <p className="text-slate-400 text-sm mt-1">
          Welcome back, Karthik! Here's your portfolio overview.
        </p>
      </motion.div>

      {/* Profile quick view */}
      {profile && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/[0.03] border border-white/10 rounded-xl p-6"
        >
          <div className="flex items-center gap-4">
            {profile.photoUrl ? (
              <img src={String(profile.photoUrl)} alt="Profile" className="w-16 h-16 rounded-full object-cover border-2 border-blue-500/30" />
            ) : (
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                <User className="w-8 h-8 text-white" />
              </div>
            )}
            <div className="flex-1">
              <h2 className="text-white font-semibold text-lg">{String(profile.name || "")}</h2>
              <p className="text-slate-400 text-sm">{String(profile.title || "")}</p>
              <p className="text-slate-500 text-xs mt-1">{String(profile.location || "")}</p>
            </div>
            <a
              href="/"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300 transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              View Live
            </a>
          </div>
        </motion.div>
      )}

      {/* Stats grid */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <h2 className="text-white font-semibold">Content Overview</h2>
          <div className="flex items-center gap-1 text-slate-500 text-xs">
            <RefreshCw className="w-3 h-3" />
            <span>Live data</span>
          </div>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
          {stats.map((s, i) => (
            <StatCard
              key={s.key}
              label={s.label}
              icon={s.icon}
              color={s.color}
              count={(queries[i].data as unknown[])?.length ?? 0}
            />
          ))}
        </div>
      </div>

      {/* Quick actions */}
      <div>
        <h2 className="text-white font-semibold mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {[
            { label: "Add Project", href: "/projects", icon: FolderKanban },
            { label: "Add Certificate", href: "/certificates", icon: Award },
            { label: "Add Experience", href: "/experience", icon: Briefcase },
            { label: "Add Achievement", href: "/achievements", icon: Trophy },
            { label: "Update Skills", href: "/skills", icon: Wrench },
            { label: "Upload Resume", href: "/resume", icon: User },
          ].map(({ label, href, icon: Icon }) => (
            <a
              key={href}
              href={href}
              className="flex items-center gap-3 bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 hover:border-white/20 rounded-xl p-4 transition-all duration-200 group"
            >
              <div className="w-9 h-9 rounded-lg bg-blue-500/10 flex items-center justify-center group-hover:bg-blue-500/20 transition-colors">
                <Icon className="w-4 h-4 text-blue-400" />
              </div>
              <span className="text-slate-300 text-sm font-medium group-hover:text-white transition-colors">{label}</span>
            </a>
          ))}
        </div>
      </div>

      {/* System status */}
      <div className="bg-emerald-500/5 border border-emerald-500/20 rounded-xl p-4 flex items-center gap-3">
        <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
        <p className="text-emerald-400 text-sm font-medium">All systems operational</p>
        <p className="text-slate-500 text-xs ml-auto">Portfolio CMS v1.0</p>
      </div>
    </div>
  );
}
