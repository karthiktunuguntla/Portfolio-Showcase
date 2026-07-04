import { useEffect, useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Save, Upload, User } from "lucide-react";
import { api, uploadFile } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";

type ProfileData = Record<string, string>;

const fields = [
  { key: "name", label: "Full Name", type: "text", placeholder: "Karthik Tunuguntla" },
  { key: "title", label: "Professional Title", type: "text", placeholder: "Aspiring Data Scientist | ML Engineer" },
  { key: "tagline", label: "Tagline", type: "text", placeholder: "Building intelligent solutions..." },
  { key: "email", label: "Email", type: "email", placeholder: "email@example.com" },
  { key: "phone", label: "Phone", type: "text", placeholder: "+91 XXXXXXXXXX" },
  { key: "location", label: "Location", type: "text", placeholder: "Vijayawada, India" },
  { key: "linkedin", label: "LinkedIn URL", type: "url", placeholder: "https://linkedin.com/in/..." },
  { key: "github", label: "GitHub URL", type: "url", placeholder: "https://github.com/..." },
  { key: "college", label: "College", type: "text", placeholder: "College name" },
  { key: "cgpa", label: "CGPA", type: "text", placeholder: "8.43" },
  { key: "graduationYear", label: "Graduation Year", type: "text", placeholder: "2027" },
];

const textareaFields = [
  { key: "about1", label: "About Me (Paragraph 1)", placeholder: "First paragraph..." },
  { key: "about2", label: "About Me (Paragraph 2)", placeholder: "Second paragraph..." },
  { key: "careerGoal", label: "Career Goal", placeholder: "Your career goal..." },
];

export default function ProfilePage() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const { data, isLoading } = useQuery({ queryKey: ["admin-profile"], queryFn: api.profile.get });
  const [form, setForm] = useState<ProfileData>({});
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (data) setForm(data as ProfileData);
  }, [data]);

  const updateMutation = useMutation({
    mutationFn: api.profile.update,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-profile"] });
      queryClient.invalidateQueries({ queryKey: ["profile"] });
      toast({ title: "Profile updated successfully!" });
    },
    onError: () => {
      toast({ title: "Failed to update profile", variant: "destructive" });
    },
  });

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadFile(file);
      setForm((f) => ({ ...f, photoUrl: url }));
      toast({ title: "Photo uploaded — save to apply changes." });
    } catch {
      toast({ title: "Upload failed", variant: "destructive" });
    } finally {
      setUploading(false);
    }
  };

  if (isLoading) return <LoadingState />;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Profile</h1>
        <p className="text-slate-400 text-sm mt-1">Update your personal information displayed on the portfolio.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Photo card */}
        <div className="bg-white/[0.03] border border-white/10 rounded-xl p-6">
          <h2 className="text-white font-semibold mb-4">Profile Photo</h2>
          <div className="flex flex-col items-center">
            {form.photoUrl ? (
              <img src={form.photoUrl} alt="Profile" className="w-32 h-32 rounded-full object-cover border-2 border-blue-500/30 mb-4" />
            ) : (
              <div className="w-32 h-32 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center mb-4">
                <User className="w-16 h-16 text-white/50" />
              </div>
            )}
            <label className="cursor-pointer">
              <input type="file" accept="image/*" className="hidden" onChange={handlePhotoUpload} />
              <div className={`flex items-center gap-2 text-sm px-4 py-2 rounded-lg border transition-all ${
                uploading ? "border-blue-500/30 text-blue-400" : "border-white/10 text-slate-400 hover:text-white hover:border-white/20"
              }`}>
                <Upload className="w-4 h-4" />
                <span>{uploading ? "Uploading..." : "Change Photo"}</span>
              </div>
            </label>
          </div>
        </div>

        {/* Form */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white/[0.03] border border-white/10 rounded-xl p-6">
            <h2 className="text-white font-semibold mb-4">Personal Information</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {fields.map(({ key, label, type, placeholder }) => (
                <div key={key}>
                  <label className="block text-sm font-medium text-slate-300 mb-1.5">{label}</label>
                  <input
                    type={type}
                    value={form[key] || ""}
                    onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
                    placeholder={placeholder}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/30 transition-all"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white/[0.03] border border-white/10 rounded-xl p-6">
            <h2 className="text-white font-semibold mb-4">Bio & Goals</h2>
            <div className="space-y-4">
              {textareaFields.map(({ key, label, placeholder }) => (
                <div key={key}>
                  <label className="block text-sm font-medium text-slate-300 mb-1.5">{label}</label>
                  <textarea
                    value={form[key] || ""}
                    onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
                    placeholder={placeholder}
                    rows={3}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/30 transition-all resize-none"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-end">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => updateMutation.mutate(form)}
              disabled={updateMutation.isPending}
              className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-semibold px-6 py-2.5 rounded-lg transition-all disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              <span>{updateMutation.isPending ? "Saving..." : "Save Changes"}</span>
            </motion.button>
          </div>
        </div>
      </div>
    </div>
  );
}

function LoadingState() {
  return (
    <div className="space-y-4">
      {[1, 2, 3].map((i) => (
        <div key={i} className="h-24 bg-white/5 rounded-xl animate-pulse" />
      ))}
    </div>
  );
}
