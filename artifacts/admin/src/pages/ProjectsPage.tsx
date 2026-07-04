import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Pencil, Trash2, X, Save, FolderKanban, Github, ExternalLink } from "lucide-react";
import { api } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";

type Project = { id: number; title: string; subtitle?: string; category?: string; status?: string; techStack?: string[]; githubUrl?: string; demoUrl?: string; overview?: string; [key: string]: unknown };

const emptyProject = { title: "", subtitle: "", category: "", status: "Completed", techStack: [] as string[], githubUrl: "", demoUrl: "", overview: "" };

function Modal({ item, onClose, onSave }: { item: Partial<Project> | null; onClose: () => void; onSave: (data: Record<string, unknown>) => void }) {
  const [form, setForm] = useState<Record<string, unknown>>(item || emptyProject);
  const [techInput, setTechInput] = useState("");

  if (!item) return null;

  const techStack = (form.techStack as string[]) || [];

  const addTech = () => {
    if (techInput.trim()) {
      setForm((f) => ({ ...f, techStack: [...techStack, techInput.trim()] }));
      setTechInput("");
    }
  };

  const removeTech = (i: number) => {
    setForm((f) => ({ ...f, techStack: techStack.filter((_, idx) => idx !== i) }));
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-start justify-center p-4 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="bg-[#0a0f1e] border border-white/10 rounded-2xl w-full max-w-2xl my-8"
        >
          <div className="flex items-center justify-between p-6 border-b border-white/10">
            <h2 className="text-white font-semibold text-lg">{(form.id as number) ? "Edit Project" : "Add Project"}</h2>
            <button onClick={onClose} className="text-slate-400 hover:text-white p-1 transition-colors"><X className="w-5 h-5" /></button>
          </div>

          <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
            {[
              { key: "title", label: "Title *", placeholder: "Project name", required: true },
              { key: "subtitle", label: "Subtitle", placeholder: "Brief description" },
              { key: "category", label: "Category", placeholder: "e.g. Machine Learning" },
              { key: "githubUrl", label: "GitHub URL", placeholder: "https://github.com/..." },
              { key: "demoUrl", label: "Demo URL", placeholder: "https://..." },
            ].map(({ key, label, placeholder }) => (
              <div key={key}>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">{label}</label>
                <input
                  value={(form[key] as string) || ""}
                  onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
                  placeholder={placeholder}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-blue-500/50 transition-all"
                />
              </div>
            ))}

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">Status</label>
              <select
                value={(form.status as string) || "Completed"}
                onChange={(e) => setForm((f) => ({ ...f, status: e.target.value }))}
                className="w-full bg-[#050816] border border-white/10 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-blue-500/50 transition-all"
              >
                {["Completed", "In Progress", "Planned"].map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">Overview</label>
              <textarea
                value={(form.overview as string) || ""}
                onChange={(e) => setForm((f) => ({ ...f, overview: e.target.value }))}
                placeholder="Project overview..."
                rows={4}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-blue-500/50 transition-all resize-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">Tech Stack</label>
              <div className="flex gap-2 mb-2">
                <input
                  value={techInput}
                  onChange={(e) => setTechInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addTech())}
                  placeholder="Add technology..."
                  className="flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-blue-500/50 transition-all"
                />
                <button onClick={addTech} className="px-3 py-2 bg-blue-600/20 border border-blue-500/30 text-blue-400 rounded-lg text-sm hover:bg-blue-600/30 transition-colors">
                  Add
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {techStack.map((tech, i) => (
                  <span key={i} className="flex items-center gap-1.5 bg-blue-500/10 border border-blue-500/20 text-blue-300 text-xs px-2.5 py-1 rounded-full">
                    {tech}
                    <button onClick={() => removeTech(i)} className="hover:text-white transition-colors"><X className="w-3 h-3" /></button>
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="p-6 border-t border-white/10 flex justify-end gap-3">
            <button onClick={onClose} className="px-4 py-2.5 text-slate-400 hover:text-white text-sm transition-colors">Cancel</button>
            <button
              onClick={() => onSave(form)}
              className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-sm font-semibold px-5 py-2.5 rounded-lg hover:from-blue-500 hover:to-purple-500 transition-all"
            >
              <Save className="w-4 h-4" />
              Save Project
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

export default function ProjectsPage() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [modal, setModal] = useState<Partial<Project> | null>(null);
  const { data: projects = [], isLoading } = useQuery({ queryKey: ["admin-projects"], queryFn: api.projects.list });

  const createMutation = useMutation({
    mutationFn: (data: Record<string, unknown>) => api.projects.create(data),
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ["admin-projects"] }); setModal(null); toast({ title: "Project added!" }); },
    onError: () => toast({ title: "Failed to add project", variant: "destructive" }),
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: Record<string, unknown> }) => api.projects.update(id, data),
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ["admin-projects"] }); setModal(null); toast({ title: "Project updated!" }); },
    onError: () => toast({ title: "Failed to update project", variant: "destructive" }),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) => api.projects.delete(id),
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ["admin-projects"] }); toast({ title: "Project deleted" }); },
    onError: () => toast({ title: "Failed to delete project", variant: "destructive" }),
  });

  const handleSave = (data: Record<string, unknown>) => {
    if (data.id) updateMutation.mutate({ id: data.id as number, data });
    else createMutation.mutate(data);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Projects</h1>
          <p className="text-slate-400 text-sm mt-1">{(projects as Project[]).length} project{(projects as Project[]).length !== 1 ? "s" : ""}</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
          onClick={() => setModal(emptyProject)}
          className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-sm font-semibold px-4 py-2.5 rounded-lg hover:from-blue-500 hover:to-purple-500 transition-all"
        >
          <Plus className="w-4 h-4" />
          Add Project
        </motion.button>
      </div>

      {isLoading ? (
        <div className="space-y-3">{[1, 2, 3].map((i) => <div key={i} className="h-20 bg-white/5 rounded-xl animate-pulse" />)}</div>
      ) : (projects as Project[]).length === 0 ? (
        <div className="text-center py-16 text-slate-500">
          <FolderKanban className="w-12 h-12 mx-auto mb-3 opacity-30" />
          <p>No projects yet. Add your first project!</p>
        </div>
      ) : (
        <div className="space-y-3">
          {(projects as Project[]).map((p) => (
            <motion.div key={p.id} layout className="bg-white/[0.03] border border-white/10 hover:border-white/20 rounded-xl p-5 flex items-start gap-4 transition-all">
              <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center flex-shrink-0">
                <FolderKanban className="w-5 h-5 text-blue-400" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="text-white font-medium">{p.title}</h3>
                  {p.status && (
                    <span className={`text-xs px-2 py-0.5 rounded-full border ${p.status === "Completed" ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400" : "bg-amber-500/10 border-amber-500/20 text-amber-400"}`}>
                      {p.status}
                    </span>
                  )}
                  {p.category && <span className="text-xs px-2 py-0.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400">{p.category}</span>}
                </div>
                {p.subtitle && <p className="text-slate-400 text-sm mt-0.5 truncate">{p.subtitle}</p>}
                {p.techStack && p.techStack.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {p.techStack.slice(0, 5).map((t) => (
                      <span key={t} className="text-xs bg-white/5 border border-white/10 text-slate-400 px-2 py-0.5 rounded-full">{t}</span>
                    ))}
                    {p.techStack.length > 5 && <span className="text-xs text-slate-500">+{p.techStack.length - 5}</span>}
                  </div>
                )}
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                {p.githubUrl && <a href={p.githubUrl} target="_blank" rel="noreferrer" className="p-1.5 text-slate-500 hover:text-white transition-colors"><Github className="w-4 h-4" /></a>}
                {p.demoUrl && <a href={p.demoUrl} target="_blank" rel="noreferrer" className="p-1.5 text-slate-500 hover:text-white transition-colors"><ExternalLink className="w-4 h-4" /></a>}
                <button onClick={() => setModal(p)} className="p-1.5 text-slate-500 hover:text-blue-400 transition-colors"><Pencil className="w-4 h-4" /></button>
                <button onClick={() => { if (confirm("Delete this project?")) deleteMutation.mutate(p.id); }} className="p-1.5 text-slate-500 hover:text-red-400 transition-colors"><Trash2 className="w-4 h-4" /></button>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {modal && <Modal item={modal} onClose={() => setModal(null)} onSave={handleSave} />}
    </div>
  );
}
