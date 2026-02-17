import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import Splash from "@/pages/Splash";
import Art from "@/pages/Art";
import Music from "@/pages/Music";
import HomeV2 from "@/pages/HomeV2";
import HomeV3 from "@/pages/HomeV3";
import HomeV4 from "@/pages/HomeV4";
import HomeV5 from "@/pages/HomeV5";
import HomeV6 from "@/pages/HomeV6";
import HomeV7 from "@/pages/HomeV7";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Splash} />
      <Route path="/enter" component={HomeV3} />
      <Route path="/art" component={Art} />
      <Route path="/music" component={Music} />
      <Route path="/v1" component={Home} />
      <Route path="/v2" component={HomeV2} />
      <Route path="/v3" component={HomeV3} />
      <Route path="/v4" component={HomeV4} />
      <Route path="/v5" component={HomeV5} />
      <Route path="/v6" component={HomeV6} />
      <Route path="/v7" component={HomeV7} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
