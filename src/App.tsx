import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Routes,
  HashRouter,
  Route,
} from "react-router-dom";
import React, { useEffect, useState } from "react";
import Dashboard from "./pages/Dashboard";
import NotFound from "./pages/NotFound";
import Search from "./pages/Search";
import Profile from "./pages/Profile";
import POHistory from "./pages/POHistory";
import PODetails from "./pages/PODetails";
import CreatePO from "./pages/CreatePO";
import "react-calendar/dist/Calendar.css";
import Modal from "react-modal";
import { Provider } from "react-redux";
import { store } from "./store";
import { useAppDispatch, useAppSelector } from "./store/hooks";
import { authService, onBoardingService } from "./services";
import Invoice from "./pages/Invoice";
import InvoiceDetails from "./pages/InvoiceDetails";
import SavedSupplier from "./pages/SavedSupplier";
import PaymentMethodSelection from "./pages/PaymentMethodSelection";
import PaymentV2 from "./pages/PaymentV2";
import Transactions from "./pages/Transactions";
import AnimatedSteppers from "./components/ui/stepers/AnimatedSteppers";
import ProfomaInvoice from "./pages/ProfomaInvoice";
import ProfomaInvoiceDetails from "./pages/ProfomatInvoiceDetails";
import Notifications from "./pages/Notifications";
import PaymentHistory from "./pages/paymentHistory";
import { setNewUser } from "./store/slices/loginSlice";
import PaymentStatusPage from "./pages/PaymentConfirmationScreen";
import GetStarted from "./pages/GetStarted";
import OnlinePayment from "./pages/OnlinePayment";
import SplashScreen from "./utils/SplashScreen";
import Onboarding from "./pages/Onboarding";
import Support from "./pages/Support";

Modal.setAppElement("#root");

export const queryClient = new QueryClient();

const App = () => {
  const { isNewUser } = useAppSelector((state) => state.auth);
  const [mobile_number, setMobile_number] = useState(null);
  const dispatch = useAppDispatch();

  useEffect(() => {
    const hash = window.location.hash;
    const queryString = hash.split("?")[1];
    const params = new URLSearchParams(queryString);
    const name = params.get("mobile_number");
    const longitude = params.get("longitude");
    const latitude = params.get("latitude");
    setMobile_number(name);
    let location = {
      accuracy: null,
      altitude: null,
      altitudeAccuracy: null,
      heading: null,
      latitude: latitude,
      longitude: longitude,
      speed: null,
    };
    localStorage.setItem("location", JSON.stringify(location));
  }, []);


  useEffect(() => {
    const getToken = async () => {
      console.log(mobile_number);
      const response = await authService.login(mobile_number);
      window.localStorage.setItem("auth_token", response.data.data.accessToken);
      const userExistResponse = await onBoardingService.checkUser();
      console.log(userExistResponse);
      dispatch(setNewUser({ isNewUser: !userExistResponse.data.userExists }));
    };

    if (mobile_number != null) {
      getToken();
    }
  }, [mobile_number]);

  return (
    <React.StrictMode>
      <Provider store={store}>
        <QueryClientProvider client={queryClient}>
          <TooltipProvider>
            <HashRouter>
              <Toaster />
              <Sonner />
              <Routes>
                {isNewUser == true && (
                  <Route path="/" element={<Onboarding />} />
                )}

                {isNewUser == false && (
                  <Route path="/" element={<Dashboard />} />
                )}

                {isNewUser == null && (
                  <Route
                    path="/"
                    element={<SplashScreen  />}
                  />
                )}

                <Route path="/started" element={<GetStarted />} />
                <Route path="/onboarding" element={<Onboarding  />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/search" element={<Search />} />
                <Route path="/saved-supplier" element={<SavedSupplier />} />
                <Route path="/transactions" element={<Transactions />} />
                <Route path="/profoma-invoice" element={<ProfomaInvoice />} />
                <Route
                  path="/profoma-invoice-details"
                  element={<ProfomaInvoiceDetails />}
                />
                <Route path="/invoice" element={<Invoice />} />
                <Route path="/support" element={<Support />} />
                <Route path="/invoice-details" element={<InvoiceDetails />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/po-history" element={<POHistory />} />
                <Route path="/payment" element={<PaymentV2 />} />
                <Route
                  path="/payment/due-invoice/:invoiceNumber"
                  element={<PaymentMethodSelection />}
                />
                <Route
                  path="/payment/history/:invoiceNumber"
                  element={<PaymentHistory />}
                />
                <Route
                  path="/payment/confirmation"
                  element={<PaymentStatusPage />}
                />
                <Route path="/payment/online" element={<OnlinePayment />} />
                <Route path="/po-details" element={<PODetails />} />
                <Route path="/create-po" element={<CreatePO />} />
                <Route path="/notification" element={<Notifications />} />
                <Route path="/stepper" element={<AnimatedSteppers />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </HashRouter>
          </TooltipProvider>
        </QueryClientProvider>
      </Provider>
    </React.StrictMode>
  );
};

export default App;
