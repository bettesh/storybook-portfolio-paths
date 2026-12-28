import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Layout from "./components/Layout";
import Index from "./pages/Index";
import ArinaProject from "./pages/ArinaProject";
import NotFound from "./pages/NotFound";
import NursesProject from "./pages/NursesProject";
import RedditToolProject from "./pages/RedditToolProject";
import ThesisProject from "./pages/ThesisProject";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Index />} />
            <Route path="/work/arina" element={<ArinaProject />} />
            <Route path="/work/thesis" element={<ThesisProject />} />
            <Route path="/work/nurses" element={<NursesProject />} />
            <Route path="/work/reddit-tool" element={<RedditToolProject />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
