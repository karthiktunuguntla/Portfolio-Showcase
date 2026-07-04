import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Upload, FileText, Trash2, Eye, CheckCircle, AlertCircle } from "lucide-react";
import { api, uploadFile } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";

export default function ResumePage() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [uploading, setUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);

  const { data: profile } = useQuery({ queryKey: ["admin-profile"], queryFn: api.profile.get });
  const profileData = profile as Record<string, string> | undefined;
  const resumeUrl = profileData?.resumeUrl;

  const updateMutation = useMutation({
    mutationFn: (data: Record<string, unknown>) => api.profile.update(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-profile"] });
      queryClient.invalidateQueries({ queryKey: ["profile"] });
    },
  });

  const handleUpload = async (file: File) => {
    if (!file.name.match(/\.(pdf|doc|docx)$/i)) {
      toast({ title: "Only PDF, DOC, or DOCX files are supported", variant: "destructive" });
      return;
    }
    setUploading(true);
    try {
      const url = await uploadFile(file);
      await updateMutation.mutateAsync({ resumeUrl: url });
      toast({ title: "Resume uploaded successfully!" });
    } catch {
      toast({ title: "Upload failed", variant: "destructive" });
    } finally {
      setUploading(false);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleUpload(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) handleUpload(file);
  };

  const handleDelete = async () => {
    if (!confirm("Remove the current resume?")) return;
    await updateMutation.mutateAsync({ resumeUrl: "" });
    toast({ title: "Resume removed" });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Resume</h1>
        <p className="text-slate-400 text-sm mt-1">Upload and manage your resume. The portfolio's download button will always point to the latest version.</p>
      </div>

      {/* Current resume */}
      {resumeUrl && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          className="bg-emerald-500/5 border border-emerald-500/20 rounded-xl p-5">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center">
              <FileText className="w-6 h-6 text-emerald-400" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-400" />
                <span className="text-white font-medium">Resume uploaded</span>
              </div>
              <p className="text-slate-400 text-sm mt-0.5 truncate">{resumeUrl}</p>
            </div>
            <div className="flex items-center gap-2">
              <a href={resumeUrl} target="_blank" rel="noreferrer"
                className="flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-lg border border-white/10 text-slate-400 hover:text-white hover:border-white/20 transition-all">
                <Eye className="w-3.5 h-3.5" /> Preview
              </a>
              <button onClick={handleDelete}
                className="flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-lg border border-red-500/20 text-red-400 hover:bg-red-500/10 transition-all">
                <Trash2 className="w-3.5 h-3.5" /> Remove
              </button>
            </div>
          </div>
        </motion.div>
      )}

      {!resumeUrl && (
        <div className="bg-amber-500/5 border border-amber-500/20 rounded-xl p-4 flex items-center gap-3">
          <AlertCircle className="w-4 h-4 text-amber-400 flex-shrink-0" />
          <p className="text-amber-400 text-sm">No resume uploaded yet. Upload one to enable the download button on your portfolio.</p>
        </div>
      )}

      {/* Upload zone */}
      <div
        onDrop={handleDrop}
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        className={`border-2 border-dashed rounded-2xl p-12 text-center transition-all ${
          dragOver ? "border-blue-500/50 bg-blue-500/5" : "border-white/10 hover:border-white/20"
        } ${uploading ? "pointer-events-none" : ""}`}
      >
        {uploading ? (
          <div className="space-y-3">
            <div className="w-10 h-10 border-2 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto" />
            <p className="text-slate-400 text-sm">Uploading your resume...</p>
          </div>
        ) : (
          <>
            <div className="w-16 h-16 rounded-2xl bg-blue-500/10 flex items-center justify-center mx-auto mb-4">
              <Upload className="w-8 h-8 text-blue-400" />
            </div>
            <p className="text-white font-medium mb-2">
              {resumeUrl ? "Replace Resume" : "Upload Resume"}
            </p>
            <p className="text-slate-400 text-sm mb-6">Drag & drop your resume here, or click to browse</p>
            <label className="cursor-pointer inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-semibold px-6 py-3 rounded-xl transition-all shadow-lg shadow-blue-500/20">
              <input type="file" accept=".pdf,.doc,.docx" className="hidden" onChange={handleFileInput} />
              <Upload className="w-4 h-4" />
              {resumeUrl ? "Replace Resume" : "Upload Resume"}
            </label>
            <p className="text-slate-500 text-xs mt-4">Supports: PDF, DOC, DOCX</p>
          </>
        )}
      </div>

      {/* Info */}
      <div className="bg-white/[0.02] border border-white/5 rounded-xl p-5">
        <h3 className="text-white font-medium mb-3">How it works</h3>
        <ul className="space-y-2 text-sm text-slate-400">
          <li className="flex items-start gap-2"><span className="text-blue-400 flex-shrink-0">1.</span> Upload your resume PDF here</li>
          <li className="flex items-start gap-2"><span className="text-blue-400 flex-shrink-0">2.</span> The file is stored securely in cloud storage</li>
          <li className="flex items-start gap-2"><span className="text-blue-400 flex-shrink-0">3.</span> The "Download Resume" button on your portfolio automatically links to this file</li>
          <li className="flex items-start gap-2"><span className="text-blue-400 flex-shrink-0">4.</span> Replace it anytime and changes go live immediately</li>
        </ul>
      </div>
    </div>
  );
}
