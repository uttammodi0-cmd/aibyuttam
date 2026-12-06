import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import AboutPage from "./pages/AboutPage";
import AIToolsPage from "./pages/AIToolsPage";
import ResponsibleAIPage from "./pages/ResponsibleAIPage";
import NewPracticeAreasPage from "./pages/NewPracticeAreasPage";
import AIRisksPage from "./pages/AIRisksPage";
import DownloadToolsPage from "./pages/DownloadToolsPage";
import InNewsPage from "./pages/InNewsPage";
import GalleryPage from "./pages/GalleryPage";
import CodeOfEthicsPage from "./pages/CodeOfEthicsPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/ai-tools" element={<AIToolsPage />} />
          <Route path="/responsible-ai" element={<ResponsibleAIPage />} />
          <Route path="/new-practice-areas" element={<NewPracticeAreasPage />} />
          <Route path="/ai-risks" element={<AIRisksPage />} />
          <Route path="/download-tools" element={<DownloadToolsPage />} />
          <Route path="/in-news" element={<InNewsPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/code-of-ethics" element={<CodeOfEthicsPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
