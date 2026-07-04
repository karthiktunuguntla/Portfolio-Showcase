import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Pencil, Trash2, X, Save, Briefcase } from "lucide-react";
import { api } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";

type Experience = { id: number; company: string; role: string; duration?: string; status?: string; responsibilities?: string[]; technologies?: string[]; [key: string]: unknown };

const emptyExp = { company: "", role: "", duration: "", status: "Completed", responsibilities: [] as string[], technologies: [] as string[] };

function Modal({ item, onClose, onSave }: { item: Partial<Experience> | null; onClose: () => void; onSave: (d: Record<string, unknown>) => void }) {
  const [form, setForm] = useState<Record<string, unknown>>(item || emptyExp);
  const [respInput, setRespInput] = useState("");
  const [techInput, setTechInput] = useState("");
  if (!item) return null;
  const responsibilities = (form.responsibilities as string[]) || [];
  const technologies = (form.technologies as string[]) || [];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-start justify-center p-4 overflow-y-auto">
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
          className="bg-[#0a0f1e] border border-white/10 rounded-2xl w-full max-w-2xl my-8">
          <div className="flex items-center justify-between p-6 border-b border-white/10">
            <h2 className="text-white font-semibold text-lg">{(form.id as number) ? "Edit Experience" : "Add Experience"}</h2>
            <button onClick={onClose} className="text-slate-400 hover:text-white p-1"><X className="w-5 h-5" /></button>
          </div>
          <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
            {[
              { key: "company", label: "Company *", placeholder: "Company name" },
              { key: "role", label: "Role *", placeholder: "Your role/title" },
              { key: "duration", label: "Duration", placeholder: "Jan 2024 – Mar 2024" },
            ].map(({ key, label, placeholder }) => (
              <div key={key}>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">{label}</label>
                <input value={(form[key] as string) || ""} onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))} placeholder={placeholder}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-blue-500/50 transition-all" />
              </div>
            ))}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">Status</label>
              <select value={(form.status as string) || "Completed"} onChange={(e) => setForm((f) => ({ ...f, status: e.target.value }))}
                className="w-full bg-[#050816] border border-white/10 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-blue-500/50 transition-all">
                {["Completed", "Current", "Upcoming"].map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">Responsibilities</label>
              <div className="flex gap-2 mb-2">
                <input value={respInput} onChange={(e) => setRespInput(e.target.value)}
                  onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); if (respInput.trim()) { setForm((f) => ({ ...f, responsibilities: [...responsibilities, respInput.trim()] })); setRespInput(""); } } }}
                  placeholder="Add responsibility..." className="flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-blue-500/50 transition-all" />
                <button onClick={() => { if (respInput.trim()) { setForm((f) => ({ ...f, responsibilities: [...responsibilities, respInput.trim()] })); setRespInput(""); } }}
                  className="px-3 py-2 bg-blue-600/20 border border-blue-500/30 text-blue-400 rounded-lg text-sm hover:bg-blue-600/30 transition-colors">Add</button>
              </div>
              <div className="space-y-1.5">
                {responsibilities.map((r, i) => (
                  <div key={i} className="flex items-start gap-2 bg-white/5 rounded-lg px-3 py-2">
                    <span className="text-slate-300 text-sm flex-1">• {r}</span>
                    <button onClick={() => setForm((f) => ({ ...f, responsibilities: responsibilities.filter((_, idx) => idx !== i) }))} className="text-slate-500 hover:text-red-400 flex-shrink-0"><X className="w-3.5 h-3.5" /></button>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">Technologies</label>
              <div className="flex gap-2 mb-2">
                <input value={techInput} onChange={(e) => setTechInput(e.target.value)}
                  onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); if (techInput.trim()) { setForm((f) => ({ ...f, technologies: [...technologies, techInput.trim()] })); setTechInput(""); } } }}
                  placeholder="Add technology..." className="flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-blue-500/50 transition-all" />
                <button onClick={() => { if (techInput.trim()) { setForm((f) => ({ ...f, technologies: [...technologies, techInput.trim()] })); setTechInput(""); } }}
                  className="px-3 py-2 bg-blue-600/20 border border-blue-500/30 text-blue-400 rounded-lg text-sm hover:bg-blue-600/30 transition-colors">Add</button>
              </div>
              <div className="flex flex-wrap gap-2">
                {technologies.map((t, i) => (
                  <span key={i} className="flex items-center gap-1.5 bg-blue-500/10 border border-blue-500/20 text-blue-300 text-xs px-2.5 py-1 rounded-full">
                    {t} <button onClick={() => setForm((f) => ({ ...f, technologies: technologies.filter((_, idx) => idx !== i) }))} className="hover:text-white"><X className="w-3 h-3" /></button>
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div className="p-6 border-t border-white/10 flex justify-end gap-3">
            <button onClick={onClose} className="px-4 py-2.5 text-slate-400 hover:text-white text-sm transition-colors">Cancel</button>
            <button onClick={() => onSave(form)} className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-sm font-semibold px-5 py-2.5 rounded-lg hover:from-blue-500 hover:to-purple-500 transition-all">
              <Save className="w-4 h-4" /> Save
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

export default function ExperiencePage() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [modal, setModal] = useState<Partial<Experience> | null>(null);
  const { data: items = [], isLoading } = useQuery({ queryKey: ["admin-experience"], queryFn: api.experience.list });

  const createMutation = useMutation({ mutationFn: (d: Record<string, unknown>) => api.experience.create(d), onSuccess: () => { queryClient.invalidateQueries({ queryKey: ["admin-experience"] }); setModal(null); toast({ title: "Experience added!" }); }, onError: () => toast({ title: "Failed", variant: "destructive" }) });
  const updateMutation = useMutation({ mutationFn: ({ id, data }: { id: number; data: Record<string, unknown> }) => api.experience.update(id, data), onSuccess: () => { queryClient.invalidateQueries({ queryKey: ["admin-experience"] }); setModal(null); toast({ title: "Experience updated!" }); }, onError: () => toast({ title: "Failed", variant: "destructive" }) });
  const deleteMutation = useMutation({ mutationFn: (id: number) => api.experience.delete(id), onSuccess: () => { queryClient.invalidateQueries({ queryKey: ["admin-experience"] }); toast({ title: "Deleted" }); }, onError: () => toast({ title: "Failed", variant: "destructive" }) });

  const handleSave = (data: Record<string, unknown>) => { if (data.id) updateMutation.mutate({ id: data.id as number, data }); else createMutation.mutate(data); };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div><h1 className="text-2xl font-bold text-white">Experience</h1><p className="text-slate-400 text-sm mt-1">{(items as Experience[]).length} experience entries</p></div>
        <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={() => setModal(emptyExp)} className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-sm font-semibold px-4 py-2.5 rounded-lg hover:from-blue-500 hover:to-purple-500 transition-all">
          <Plus className="w-4 h-4" /> Add Experience
        </motion.button>
      </div>
      {isLoading ? <div className="space-y-3">{[1, 2].map((i) => <div key={i} className="h-24 bg-white/5 rounded-xl animate-pulse" />)}</div> :
        (items as Experience[]).length === 0 ? <div className="text-center py-16 text-slate-500"><Briefcase className="w-12 h-12 mx-auto mb-3 opacity-30" /><p>No experience entries yet.</p></div> : (
          <div className="space-y-4">
            {(items as Experience[]).map((e) => (
              <motion.div key={e.id} layout className="bg-white/[0.03] border border-white/10 hover:border-white/20 rounded-xl p-5 transition-all">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center flex-shrink-0"><Briefcase className="w-5 h-5 text-green-400" /></div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-white font-medium">{e.role}</h3>
                      <span className="text-slate-400 text-sm">@ {e.company}</span>
                      {e.status && <span className={`text-xs px-2 py-0.5 rounded-full border ${e.status === "Current" ? "bg-green-500/10 border-green-500/20 text-green-400" : "bg-slate-500/10 border-slate-500/20 text-slate-400"}`}>{e.status}</span>}
                    </div>
                    {e.duration && <p className="text-slate-500 text-sm mt-0.5">{e.duration}</p>}
                    {e.technologies && e.technologies.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mt-2">{e.technologies.slice(0, 5).map((t) => <span key={t} className="text-xs bg-white/5 border border-white/10 text-slate-400 px-2 py-0.5 rounded-full">{t}</span>)}</div>
                    )}
                  </div>
                  <div className="flex items-center gap-1 flex-shrink-0">
                    <button onClick={() => setModal(e)} className="p-1.5 text-slate-500 hover:text-blue-400 transition-colors"><Pencil className="w-4 h-4" /></button>
                    <button onClick={() => { if (confirm("Delete?")) deleteMutation.mutate(e.id); }} className="p-1.5 text-slate-500 hover:text-red-400 transition-colors"><Trash2 className="w-4 h-4" /></button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      {modal && <Modal item={modal} onClose={() => setModal(null)} onSave={handleSave} />}
    </div>
  );
}
