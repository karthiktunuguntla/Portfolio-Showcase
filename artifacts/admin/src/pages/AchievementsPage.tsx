import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Pencil, Trash2, X, Save, Trophy, Upload } from "lucide-react";
import { api, uploadFile } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";

type Achievement = { id: number; title: string; description?: string; date?: string; category?: string; imageUrl?: string; [key: string]: unknown };

const emptyAch = { title: "", description: "", date: "", category: "" };

function Modal({ item, onClose, onSave }: { item: Partial<Achievement> | null; onClose: () => void; onSave: (d: Record<string, unknown>) => void }) {
  const [form, setForm] = useState<Record<string, unknown>>(item || emptyAch);
  const [uploading, setUploading] = useState(false);
  const { toast } = useToast();
  if (!item) return null;

  const handleImgUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]; if (!file) return;
    setUploading(true);
    try { const url = await uploadFile(file); setForm((f) => ({ ...f, imageUrl: url })); }
    catch { toast({ title: "Upload failed", variant: "destructive" }); }
    finally { setUploading(false); }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="bg-[#0a0f1e] border border-white/10 rounded-2xl w-full max-w-lg">
          <div className="flex items-center justify-between p-6 border-b border-white/10">
            <h2 className="text-white font-semibold text-lg">{(form.id as number) ? "Edit Achievement" : "Add Achievement"}</h2>
            <button onClick={onClose} className="text-slate-400 hover:text-white p-1"><X className="w-5 h-5" /></button>
          </div>
          <div className="p-6 space-y-4">
            {[{ key: "title", label: "Title *", placeholder: "Achievement title" }, { key: "date", label: "Date", placeholder: "June 2024" }, { key: "category", label: "Category", placeholder: "Hackathon, Competition, etc." }].map(({ key, label, placeholder }) => (
              <div key={key}><label className="block text-sm font-medium text-slate-300 mb-1.5">{label}</label>
                <input value={(form[key] as string) || ""} onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))} placeholder={placeholder} className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-blue-500/50 transition-all" />
              </div>
            ))}
            <div><label className="block text-sm font-medium text-slate-300 mb-1.5">Description</label>
              <textarea value={(form.description as string) || ""} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} placeholder="Describe this achievement..." rows={3}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-blue-500/50 transition-all resize-none" />
            </div>
            <div><label className="block text-sm font-medium text-slate-300 mb-1.5">Image</label>
              <div className="flex items-center gap-3">
                {form.imageUrl && <img src={form.imageUrl as string} alt="" className="w-14 h-10 rounded object-cover border border-white/10" />}
                <label className="cursor-pointer flex items-center gap-2 text-sm px-4 py-2 rounded-lg border border-white/10 text-slate-400 hover:text-white hover:border-white/20 transition-all">
                  <input type="file" accept="image/*" className="hidden" onChange={handleImgUpload} />
                  <Upload className="w-4 h-4" /><span>{uploading ? "Uploading..." : "Upload Image"}</span>
                </label>
              </div>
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

export default function AchievementsPage() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [modal, setModal] = useState<Partial<Achievement> | null>(null);
  const { data: items = [], isLoading } = useQuery({ queryKey: ["admin-achievements"], queryFn: api.achievements.list });

  const createMutation = useMutation({ mutationFn: (d: Record<string, unknown>) => api.achievements.create(d), onSuccess: () => { queryClient.invalidateQueries({ queryKey: ["admin-achievements"] }); setModal(null); toast({ title: "Achievement added!" }); }, onError: () => toast({ title: "Failed", variant: "destructive" }) });
  const updateMutation = useMutation({ mutationFn: ({ id, data }: { id: number; data: Record<string, unknown> }) => api.achievements.update(id, data), onSuccess: () => { queryClient.invalidateQueries({ queryKey: ["admin-achievements"] }); setModal(null); toast({ title: "Updated!" }); }, onError: () => toast({ title: "Failed", variant: "destructive" }) });
  const deleteMutation = useMutation({ mutationFn: (id: number) => api.achievements.delete(id), onSuccess: () => { queryClient.invalidateQueries({ queryKey: ["admin-achievements"] }); toast({ title: "Deleted" }); }, onError: () => toast({ title: "Failed", variant: "destructive" }) });

  const handleSave = (data: Record<string, unknown>) => { if (data.id) updateMutation.mutate({ id: data.id as number, data }); else createMutation.mutate(data); };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div><h1 className="text-2xl font-bold text-white">Achievements</h1><p className="text-slate-400 text-sm mt-1">{(items as Achievement[]).length} achievements</p></div>
        <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={() => setModal(emptyAch)} className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-sm font-semibold px-4 py-2.5 rounded-lg hover:from-blue-500 hover:to-purple-500 transition-all">
          <Plus className="w-4 h-4" /> Add Achievement
        </motion.button>
      </div>
      {isLoading ? <div className="space-y-3">{[1, 2, 3].map((i) => <div key={i} className="h-20 bg-white/5 rounded-xl animate-pulse" />)}</div> :
        (items as Achievement[]).length === 0 ? <div className="text-center py-16 text-slate-500"><Trophy className="w-12 h-12 mx-auto mb-3 opacity-30" /><p>No achievements yet.</p></div> : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {(items as Achievement[]).map((a) => (
              <motion.div key={a.id} layout className="bg-white/[0.03] border border-white/10 hover:border-white/20 rounded-xl p-5 transition-all">
                <div className="flex items-start gap-4">
                  {a.imageUrl ? <img src={a.imageUrl} alt={a.title} className="w-12 h-12 rounded-lg object-cover border border-white/10 flex-shrink-0" /> :
                    <div className="w-12 h-12 rounded-lg bg-amber-500/10 flex items-center justify-center flex-shrink-0"><Trophy className="w-6 h-6 text-amber-400" /></div>}
                  <div className="flex-1 min-w-0">
                    <h3 className="text-white font-medium text-sm">{a.title}</h3>
                    {a.description && <p className="text-slate-400 text-xs mt-0.5 line-clamp-2">{a.description}</p>}
                    <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                      {a.date && <span className="text-slate-500 text-xs">{a.date}</span>}
                      {a.category && <span className="text-xs bg-amber-500/10 border border-amber-500/20 text-amber-400 px-2 py-0.5 rounded-full">{a.category}</span>}
                    </div>
                  </div>
                  <div className="flex items-center gap-1 flex-shrink-0">
                    <button onClick={() => setModal(a)} className="p-1.5 text-slate-500 hover:text-blue-400 transition-colors"><Pencil className="w-3.5 h-3.5" /></button>
                    <button onClick={() => { if (confirm("Delete?")) deleteMutation.mutate(a.id); }} className="p-1.5 text-slate-500 hover:text-red-400 transition-colors"><Trash2 className="w-3.5 h-3.5" /></button>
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
