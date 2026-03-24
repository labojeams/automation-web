import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Login from "./pages/Login";
import MainLayout from "./components/MainLayout";
import Overview from "./pages/dashboard/Overview";
import TestSets from "./pages/dashboard/TestSets";
import Requirements from "./pages/dashboard/Requirements";
import Analysis from "./pages/dashboard/Analysis";
import TestCases from "./pages/dashboard/TestCases";
import KnowledgeBrowse from "./pages/dashboard/KnowledgeBrowse";
import KnowledgeEntry from "./pages/dashboard/KnowledgeEntry";
import Automation from "./pages/dashboard/Automation";
import HttpStudio from "./pages/dashboard/HttpStudio";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/dashboard" element={<MainLayout />}>
            <Route index element={<Overview />} />
            <Route path="test-sets" element={<TestSets />} />
            <Route path="requirements" element={<Requirements />} />
            <Route path="analysis" element={<Analysis />} />
            <Route path="test-cases" element={<TestCases />} />
            <Route path="knowledge-browse" element={<KnowledgeBrowse />} />
            <Route path="knowledge-entry" element={<KnowledgeEntry />} />
            <Route path="automation" element={<Automation />} />
            <Route path="http-studio" element={<HttpStudio />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
