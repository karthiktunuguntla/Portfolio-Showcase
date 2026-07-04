import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Pencil, Trash2, X, Save, Wrench } from "lucide-react";
import { api } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";

type SkillCategory = { id: number; category: string; items: string[]; icon?: string; order?: number };

const emptySkill = { category: "", items: [] as string[], icon: "Wrench" };

function Modal({ item, onClose, onSave }: { item: Partial<SkillCategory> | null; onClose: () => void; onSave: (d: Record<string, unknown>) => void }) {
  const [form, setForm] = useState<Record<string, unknown>>(item || emptySkill);
  const [skillInput, setSkillInput] = useState("");
  if (!item) return null;
  const items = (form.items as string[]) || [];

  const addSkill = () => { if (skillInput.trim()) { setForm((f) => ({ ...f, items: [...items, skillInput.trim()] })); setSkillInput(""); } };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="bg-[#0a0f1e] border border-white/10 rounded-2xl w-full max-w-lg">
          <div className="flex items-center justify-between p-6 border-b border-white/10">
            <h2 className="text-white font-semibold text-lg">{(form.id as number) ? "Edit Skill Category" : "Add Skill Category"}</h2>
            <button onClick={onClose} className="text-slate-400 hover:text-white p-1"><X className="w-5 h-5" /></button>
          </div>
          <div className="p-6 space-y-4 max-h-[65vh] overflow-y-auto">
            <div><label className="block text-sm font-medium text-slate-300 mb-1.5">Category Name *</label>
              <input value={(form.category as string) || ""} onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))} placeholder="e.g. Machine Learning"
                className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-blue-500/50 transition-all" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">Skills</label>
              <div className="flex gap-2 mb-3">
                <input value={skillInput} onChange={(e) => setSkillInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addSkill())}
                  placeholder="Add skill name..." className="flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-blue-500/50 transition-all" />
                <button onClick={addSkill} className="px-3 py-2 bg-blue-600/20 border border-blue-500/30 text-blue-400 rounded-lg text-sm hover:bg-blue-600/30 transition-colors">Add</button>
              </div>
              <div className="flex flex-wrap gap-2">
                {items.map((skill, i) => (
                  <span key={i} className="flex items-center gap-1.5 bg-blue-500/10 border border-blue-500/20 text-blue-300 text-sm px-3 py-1.5 rounded-full">
                    {skill}
                    <button onClick={() => setForm((f) => ({ ...f, items: items.filter((_, idx) => idx !== i) }))} className="hover:text-white transition-colors"><X className="w-3 h-3" /></button>
                  </span>
                ))}
              </div>
              {items.length === 0 && <p className="text-slate-500 text-xs">No skills added yet.</p>}
            </div>
          </div>
          <div className="p-6 border-t border-white/10 flex justify-end gap-3">
            <button onClick={onClose} className="px-4 py-2.5 text-slate-400 hover:text-white text-sm transition-colors">Cancel</button>
            <button onClick={() => onSave(form)} className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-sm font-semibold px-5 py-2.5 rounded-lg hover:from-blue-500 hover:to-purple-500 transition-all"><Save className="w-4 h-4" /> Save</button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

export default function SkillsPage() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [modal, setModal] = useState<Partial<SkillCategory> | null>(null);
  const { data: categories = [], isLoading } = useQuery({ queryKey: ["admin-skills"], queryFn: api.skills.list });

  const createMutation = useMutation({ mutationFn: (d: Record<string, unknown>) => api.skills.create(d), onSuccess: () => { queryClient.invalidateQueries({ queryKey: ["admin-skills"] }); setModal(null); toast({ title: "Category added!" }); }, onError: () => toast({ title: "Failed", variant: "destructive" }) });
  const updateMutation = useMutation({ mutationFn: ({ id, data }: { id: number; data: Record<string, unknown> }) => api.skills.update(id, data), onSuccess: () => { queryClient.invalidateQueries({ queryKey: ["admin-skills"] }); setModal(null); toast({ title: "Updated!" }); }, onError: () => toast({ title: "Failed", variant: "destructive" }) });
  const deleteMutation = useMutation({ mutationFn: (id: number) => api.skills.delete(id), onSuccess: () => { queryClient.invalidateQueries({ queryKey: ["admin-skills"] }); toast({ title: "Deleted" }); }, onError: () => toast({ title: "Failed", variant: "destructive" }) });

  const handleSave = (data: Record<string, unknown>) => { if (data.id) updateMutation.mutate({ id: data.id as number, data }); else createMutation.mutate(data); };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div><h1 className="text-2xl font-bold text-white">Skills</h1><p className="text-slate-400 text-sm mt-1">Manage skill categories</p></div>
        <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={() => setModal(emptySkill)} className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-sm font-semibold px-4 py-2.5 rounded-lg hover:from-blue-500 hover:to-purple-500 transition-all">
          <Plus className="w-4 h-4" /> Add Category
        </motion.button>
      </div>
      {isLoading ? <div className="space-y-3">{[1, 2, 3].map((i) => <div key={i} className="h-28 bg-white/5 rounded-xl animate-pulse" />)}</div> :
        (categories as SkillCategory[]).length === 0 ? <div className="text-center py-16 text-slate-500"><Wrench className="w-12 h-12 mx-auto mb-3 opacity-30" /><p>No skill categories yet.</p></div> : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {(categories as SkillCategory[]).map((cat) => (
              <motion.div key={cat.id} layout className="bg-white/[0.03] border border-white/10 hover:border-white/20 rounded-xl p-5 transition-all">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-pink-500/10 flex items-center justify-center"><Wrench className="w-4 h-4 text-pink-400" /></div>
                    <h3 className="text-white font-semibold">{cat.category}</h3>
                  </div>
                  <div className="flex items-center gap-1">
                    <button onClick={() => setModal(cat)} className="p-1.5 text-slate-500 hover:text-blue-400 transition-colors"><Pencil className="w-3.5 h-3.5" /></button>
                    <button onClick={() => { if (confirm("Delete this category?")) deleteMutation.mutate(cat.id); }} className="p-1.5 text-slate-500 hover:text-red-400 transition-colors"><Trash2 className="w-3.5 h-3.5" /></button>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {cat.items.slice(0, 8).map((s) => <span key={s} className="text-xs bg-white/5 border border-white/10 text-slate-300 px-2.5 py-1 rounded-full">{s}</span>)}
                  {cat.items.length > 8 && <span className="text-xs text-slate-500 px-2.5 py-1">+{cat.items.length - 8} more</span>}
                </div>
                <p className="text-slate-500 text-xs mt-2">{cat.items.length} skills</p>
              </motion.div>
            ))}
          </div>
        )}
      {modal && <Modal item={modal} onClose={() => setModal(null)} onSave={handleSave} />}
    </div>
  );
}
