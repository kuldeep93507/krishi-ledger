import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import AdminPanel from "@/pages/AdminPanel";
import FarmerPanel from "@/pages/FarmerPanel";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/admin/*?" component={AdminPanel} />
      <Route path="/farmer/*?" component={FarmerPanel} />
      <Route path="/" component={() => (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-green-100 dark:from-green-950 dark:to-green-900">
          <div className="text-center space-y-6">
            <h1 className="text-4xl font-bold">Pensiya Farm</h1>
            <p className="text-xl text-muted-foreground">कृषि सेवा प्रबंधन सिस्टम</p>
            <div className="flex gap-4 justify-center">
              <a href="/admin" className="px-6 py-3 bg-primary text-primary-foreground rounded-lg hover-elevate">
                एडमिन पैनल
              </a>
              <a href="/farmer" className="px-6 py-3 bg-secondary text-secondary-foreground rounded-lg hover-elevate">
                किसान पैनल
              </a>
            </div>
          </div>
        </div>
      )} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="min-h-screen bg-background">
          <Router />
        </div>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
