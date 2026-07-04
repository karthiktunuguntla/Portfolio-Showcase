import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider, useQuery } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { api } from "@/lib/api";
import Login from "@/pages/Login";
import AdminLayout from "@/components/AdminLayout";
import Dashboard from "@/pages/Dashboard";
import ProfilePage from "@/pages/ProfilePage";
import ProjectsPage from "@/pages/ProjectsPage";
import CertificatesPage from "@/pages/CertificatesPage";
import ExperiencePage from "@/pages/ExperiencePage";
import AchievementsPage from "@/pages/AchievementsPage";
import SkillsPage from "@/pages/SkillsPage";
import ResumePage from "@/pages/ResumePage";
import SettingsPage from "@/pages/SettingsPage";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { retry: false, staleTime: 30_000 },
  },
});

function AuthWrapper() {
  const { data, isLoading } = useQuery({
    queryKey: ["auth-me"],
    queryFn: api.auth.me,
    staleTime: 60_000,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#050816]">
        <div className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!data?.isAdmin) {
    return <Login />;
  }

  return (
    <AdminLayout>
      <Switch>
        <Route path="/" component={Dashboard} />
        <Route path="/profile" component={ProfilePage} />
        <Route path="/projects" component={ProjectsPage} />
        <Route path="/certificates" component={CertificatesPage} />
        <Route path="/experience" component={ExperiencePage} />
        <Route path="/achievements" component={AchievementsPage} />
        <Route path="/skills" component={SkillsPage} />
        <Route path="/resume" component={ResumePage} />
        <Route path="/settings" component={SettingsPage} />
        <Route component={Dashboard} />
      </Switch>
    </AdminLayout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <AuthWrapper />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
