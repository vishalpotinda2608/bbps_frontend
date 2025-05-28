
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import React from "react";
import { Provider } from "react-redux";
import Index from "./pages/Index";
import Dashboard from "./pages/Dashboard";
import NotFound from "./pages/NotFound";
import Onboarding from "./pages/Onboarding";
import Search from "./pages/Search";
import Profile from "./pages/Profile";
import POHistory from "./pages/POHistory";
import PODetails from "./pages/PODetails";
import CreatePO from "./pages/CreatePO";
import PanValidation from "./pages/PanValidation";
import 'react-calendar/dist/Calendar.css';
import Modal from "react-modal";
import { useSelector } from 'react-redux';
import SavedSupplier from "./pages/SavedSupplier";
import Invoice from "./pages/Invoice";
import InvoiceDetails from "./pages/InvoiceDetails";
import { RootState, store } from "./store";

Modal.setAppElement('#root');

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
      staleTime: 5 * 60 * 1000, // 5 minutes
    },
  },
});

const AppContent = () => {
  const { isNewUser } = useSelector((state: RootState) => state.auth);
  
  return (
    <React.StrictMode>
      <TooltipProvider>
        <BrowserRouter>
          <Toaster />
          <Sonner />
          <Routes>
            {isNewUser ? <Route path="/" element={<Onboarding />} /> : <Route path="/" element={<Dashboard />} />}
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/search" element={<Search />} />
            <Route path="/saved-supplier" element={<SavedSupplier />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/po-history" element={<POHistory />} />
            <Route path="/po-details" element={<PODetails />} />
            <Route path="/create-po" element={<CreatePO />} />
            <Route path="/invoice" element={<Invoice />} />
            <Route path="/invoice-details" element={<InvoiceDetails />} />
            <Route path="/pan-validation" element={<PanValidation />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </React.StrictMode>
  );
};

const App = () => {
  return (
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <AppContent />
      </QueryClientProvider>
    </Provider>
  );
};

export default App;
