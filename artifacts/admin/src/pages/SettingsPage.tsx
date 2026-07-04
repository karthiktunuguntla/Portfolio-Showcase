import { useEffect, useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Save, Settings } from "lucide-react";
import { api } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";

const settingsFields = [
  { key: "siteTitle", label: "Site Title", placeholder: "Karthik Tunuguntla — Portfolio", description: "Displayed in browser tab and SEO" },
  { key: "siteDescription", label: "SEO Description", placeholder: "Aspiring Data Scientist and ML Engineer...", description: "Used for search engine previews", multiline: true },
  { key: "ogImage", label: "Open Graph Image URL", placeholder: "https://...", description: "Social media preview image" },
  { key: "footerText", label: "Footer Text", placeholder: "Made with ❤️ by Karthik", description: "Text shown in the portfolio footer" },
  { key: "contactEmail", label: "Contact Email", placeholder: "karthiktunuguntla000@gmail.com", description: "Email for contact form (if any)" },
];

export default function SettingsPage() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const { data, isLoading } = useQuery({ queryKey: ["admin-settings"], queryFn: api.settings.get });
  const [form, setForm] = useState<Record<string, string>>({});

  useEffect(() => { if (data) setForm(data as Record<string, string>); }, [data]);

  const updateMutation = useMutation({
    mutationFn: api.settings.update,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-settings"] });
      toast({ title: "Settings saved!" });
    },
    onError: () => toast({ title: "Failed to save settings", variant: "destructive" }),
  });

  if (isLoading) return <div className="space-y-4">{[1, 2, 3].map((i) => <div key={i} className="h-20 bg-white/5 rounded-xl animate-pulse" />)}</div>;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Settings</h1>
        <p className="text-slate-400 text-sm mt-1">Configure site-wide settings for your portfolio.</p>
      </div>

      <div className="bg-white/[0.03] border border-white/10 rounded-xl p-6 space-y-5">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-9 h-9 rounded-lg bg-slate-500/10 flex items-center justify-center"><Settings className="w-4 h-4 text-slate-400" /></div>
          <h2 className="text-white font-semibold">Site Configuration</h2>
        </div>

        {settingsFields.map(({ key, label, placeholder, description, multiline }) => (
          <div key={key}>
            <label className="block text-sm font-medium text-slate-300 mb-1">{label}</label>
            {description && <p className="text-xs text-slate-500 mb-1.5">{description}</p>}
            {multiline ? (
              <textarea
                value={form[key] || ""}
                onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
                placeholder={placeholder}
                rows={3}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/30 transition-all resize-none"
              />
            ) : (
              <input
                value={form[key] || ""}
                onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
                placeholder={placeholder}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/30 transition-all"
              />
            )}
          </div>
        ))}

        <div className="flex justify-end pt-2">
          <motion.button
            whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
            onClick={() => updateMutation.mutate(form)}
            disabled={updateMutation.isPending}
            className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-semibold px-6 py-2.5 rounded-lg transition-all disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            {updateMutation.isPending ? "Saving..." : "Save Settings"}
          </motion.button>
        </div>
      </div>

      {/* Security note */}
      <div className="bg-blue-500/5 border border-blue-500/20 rounded-xl p-5">
        <h3 className="text-blue-400 font-medium mb-2 text-sm">🔒 Admin Password</h3>
        <p className="text-slate-400 text-sm">
          Your admin password is stored as the <code className="text-blue-300 bg-blue-500/10 px-1.5 py-0.5 rounded text-xs">ADMIN_PASSWORD</code> environment variable.
          Change it anytime from the Replit Secrets panel.
        </p>
      </div>
    </div>
  );
}
