import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Pencil, Trash2, X, Save, Award, Upload, ExternalLink } from "lucide-react";
import { api, uploadFile } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";

type Certificate = { id: number; title: string; issuer: string; issueDate?: string; category?: string; credentialUrl?: string; imageUrl?: string; status?: string; [key: string]: unknown };

const emptyCert = { title: "", issuer: "", issueDate: "", category: "Machine Learning", credentialUrl: "", status: "Completed" };

function Modal({ item, onClose, onSave }: { item: Partial<Certificate> | null; onClose: () => void; onSave: (d: Record<string, unknown>) => void }) {
  const [form, setForm] = useState<Record<string, unknown>>(item || emptyCert);
  const [uploading, setUploading] = useState(false);
  const { toast } = useToast();

  if (!item) return null;

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadFile(file);
      setForm((f) => ({ ...f, imageUrl: url }));
    } catch { toast({ title: "Upload failed", variant: "destructive" }); }
    finally { setUploading(false); }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
          className="bg-[#0a0f1e] border border-white/10 rounded-2xl w-full max-w-lg">
          <div className="flex items-center justify-between p-6 border-b border-white/10">
            <h2 className="text-white font-semibold text-lg">{(form.id as number) ? "Edit Certificate" : "Add Certificate"}</h2>
            <button onClick={onClose} className="text-slate-400 hover:text-white p-1"><X className="w-5 h-5" /></button>
          </div>
          <div className="p-6 space-y-4 max-h-[65vh] overflow-y-auto">
            {[
              { key: "title", label: "Title *", placeholder: "Certificate name" },
              { key: "issuer", label: "Issuer *", placeholder: "Google, Coursera, etc." },
              { key: "issueDate", label: "Issue Date", placeholder: "June 2024" },
              { key: "credentialUrl", label: "Credential URL", placeholder: "https://..." },
            ].map(({ key, label, placeholder }) => (
              <div key={key}>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">{label}</label>
                <input value={(form[key] as string) || ""} onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))} placeholder={placeholder}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-blue-500/50 transition-all" />
              </div>
            ))}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">Category</label>
              <select value={(form.category as string) || ""} onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
                className="w-full bg-[#050816] border border-white/10 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-blue-500/50 transition-all">
                {["Machine Learning", "Deep Learning", "Data Science", "Cloud", "Programming", "Other"].map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">Certificate Image/PDF</label>
              <div className="flex items-center gap-3">
                {form.imageUrl && <img src={form.imageUrl as string} alt="cert" className="w-16 h-12 rounded object-cover border border-white/10" />}
                <label className="cursor-pointer flex items-center gap-2 text-sm px-4 py-2 rounded-lg border border-white/10 text-slate-400 hover:text-white hover:border-white/20 transition-all">
                  <input type="file" accept="image/*,.pdf" className="hidden" onChange={handleImageUpload} />
                  <Upload className="w-4 h-4" />
                  <span>{uploading ? "Uploading..." : "Upload Image"}</span>
                </label>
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

export default function CertificatesPage() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [modal, setModal] = useState<Partial<Certificate> | null>(null);
  const { data: certs = [], isLoading } = useQuery({ queryKey: ["admin-certificates"], queryFn: api.certificates.list });

  const createMutation = useMutation({
    mutationFn: (data: Record<string, unknown>) => api.certificates.create(data),
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ["admin-certificates"] }); setModal(null); toast({ title: "Certificate added!" }); },
    onError: () => toast({ title: "Failed to add certificate", variant: "destructive" }),
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: Record<string, unknown> }) => api.certificates.update(id, data),
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ["admin-certificates"] }); setModal(null); toast({ title: "Certificate updated!" }); },
    onError: () => toast({ title: "Failed to update certificate", variant: "destructive" }),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) => api.certificates.delete(id),
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ["admin-certificates"] }); toast({ title: "Certificate deleted" }); },
    onError: () => toast({ title: "Failed to delete certificate", variant: "destructive" }),
  });

  const handleSave = (data: Record<string, unknown>) => {
    if (data.id) updateMutation.mutate({ id: data.id as number, data });
    else createMutation.mutate(data);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Certificates</h1>
          <p className="text-slate-400 text-sm mt-1">{(certs as Certificate[]).length} certificate{(certs as Certificate[]).length !== 1 ? "s" : ""}</p>
        </div>
        <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={() => setModal(emptyCert)}
          className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-sm font-semibold px-4 py-2.5 rounded-lg hover:from-blue-500 hover:to-purple-500 transition-all">
          <Plus className="w-4 h-4" /> Add Certificate
        </motion.button>
      </div>

      {isLoading ? (
        <div className="space-y-3">{[1, 2, 3].map((i) => <div key={i} className="h-20 bg-white/5 rounded-xl animate-pulse" />)}</div>
      ) : (certs as Certificate[]).length === 0 ? (
        <div className="text-center py-16 text-slate-500"><Award className="w-12 h-12 mx-auto mb-3 opacity-30" /><p>No certificates yet.</p></div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {(certs as Certificate[]).map((c) => (
            <motion.div key={c.id} layout className="bg-white/[0.03] border border-white/10 hover:border-white/20 rounded-xl p-5 transition-all">
              <div className="flex items-start gap-4">
                {c.imageUrl ? (
                  <img src={c.imageUrl} alt={c.title} className="w-14 h-10 rounded object-cover border border-white/10 flex-shrink-0" />
                ) : (
                  <div className="w-12 h-12 rounded-lg bg-purple-500/10 flex items-center justify-center flex-shrink-0">
                    <Award className="w-6 h-6 text-purple-400" />
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <h3 className="text-white font-medium text-sm leading-tight">{c.title}</h3>
                  <p className="text-slate-400 text-xs mt-0.5">{c.issuer}</p>
                  {c.issueDate && <p className="text-slate-500 text-xs mt-0.5">{c.issueDate}</p>}
                  {c.category && <span className="inline-block mt-1.5 text-xs bg-purple-500/10 border border-purple-500/20 text-purple-400 px-2 py-0.5 rounded-full">{c.category}</span>}
                </div>
                <div className="flex items-center gap-1 flex-shrink-0">
                  {c.credentialUrl && <a href={c.credentialUrl} target="_blank" rel="noreferrer" className="p-1.5 text-slate-500 hover:text-white transition-colors"><ExternalLink className="w-3.5 h-3.5" /></a>}
                  <button onClick={() => setModal(c)} className="p-1.5 text-slate-500 hover:text-blue-400 transition-colors"><Pencil className="w-3.5 h-3.5" /></button>
                  <button onClick={() => { if (confirm("Delete?")) deleteMutation.mutate(c.id); }} className="p-1.5 text-slate-500 hover:text-red-400 transition-colors"><Trash2 className="w-3.5 h-3.5" /></button>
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
