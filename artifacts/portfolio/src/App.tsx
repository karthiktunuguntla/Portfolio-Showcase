import { Switch, Route, Router as WouterRouter } from "wouter";
import { useState } from "react";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SettingsProvider } from "@/context/SettingsContext";
import { LoadingScreen } from "@/components/ui/LoadingScreen";
import Home from "@/pages/Home";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  const [loading, setLoading] = useState(true);

  return (
    <SettingsProvider>
      <TooltipProvider>
        {loading && <LoadingScreen onComplete={() => setLoading(false)} />}
        {!loading && (
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
            <Router />
          </WouterRouter>
        )}
        <Toaster />
      </TooltipProvider>
    </SettingsProvider>
  );
}

export default App;
