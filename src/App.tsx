import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Routes, HashRouter, Route } from "react-router-dom";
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
import { setDetails, setNewUser, setStage } from "./store/slices/loginSlice";
import PaymentStatusPage from "./pages/PaymentConfirmationScreen";
import GetStarted from "./pages/GetStarted";
import OnlinePayment from "./pages/OnlinePayment";
import SplashScreen from "./utils/SplashScreen";
import Onboarding from "./pages/Onboarding";
import Support from "./pages/Support";
import { Stage } from "./services/onBoardingService";
import { updatePanValidation } from "./store/slices/onboardingSlice";
import SupplierDetails from "./pages/SupplierDetails";
import { fetchBuyerDetails } from "./store/slices/dashboardSlice";
import { isMockMode, MOCK_MOBILE } from "./mock";
Modal.setAppElement("#root");
export const queryClient = new QueryClient();

const App = () => {
  const { isNewUser, stage } = useAppSelector((state) => state.auth);
  const [mobile_number, setMobile_number] = useState(null);
  const dispatch = useAppDispatch();

  useEffect(() => {
    const hash = window.location.hash;
    const queryString = hash.split("?")[1];
    const params = new URLSearchParams(queryString);
    const name = params.get("mobile_number");
    const longitude = params.get("longitude");
    const latitude = params.get("latitude");
    const localMobileNumber = localStorage.getItem("mobile_number");

    const fallbackMobile = isMockMode ? MOCK_MOBILE : localMobileNumber;
    const mobileNo = name
      ? name
      : fallbackMobile
        ? "91" + fallbackMobile
        : "";
    const mobileNumber = mobileNo
      ? mobileNo.replace(/^(\+91|91)/, "").replace(/\D/g, "")
      : isMockMode
        ? MOCK_MOBILE
        : "";

    setMobile_number(mobileNumber);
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
      try {
        const response = await authService.login(mobile_number);
        const accessToken =
          response?.data?.data?.accessToken || "mock-access-token-bbps";
        window.localStorage.setItem("auth_token", accessToken);

        mobile_number &&
          window.localStorage.setItem("mobile_number", mobile_number);
        const userExistResponse = await onBoardingService.checkUser();
        const buyerResult = await dispatch(fetchBuyerDetails());
        const buyerData = fetchBuyerDetails.fulfilled.match(buyerResult)
          ? buyerResult.payload
          : null;

        dispatch(
          setNewUser({ isNewUser: !userExistResponse.data.userExists }),
        );
        dispatch(setStage({ stage: buyerData?.stage ?? null }));
        dispatch(
          setDetails({
            previousDetails: buyerData ? { data: buyerData } : null,
            mobileNumber: mobile_number,
          }),
        );
        dispatch(
          updatePanValidation({ mobileNumber: buyerData?.mobile }),
        );
        if (buyerData?.pan?.businesses?.[0]?.b2BIds?.[0]?.b2bId) {
          window.localStorage.setItem(
            "B2B",
            buyerData.pan.businesses[0].b2BIds[0].b2bId,
          );
        }
      } catch (error) {
        console.error("Bootstrap auth failed:", error);
        if (isMockMode) {
          dispatch(setNewUser({ isNewUser: false }));
          dispatch(setStage({ stage: Stage.STAGE_NEW }));
        }
      }
    };

    if (mobile_number != null && mobile_number !== "") {
      getToken();
    }
  }, [mobile_number]);

  const defaultActivePage = () => {
    console.log(isNewUser, stage);
    if (isNewUser == true || (isNewUser == false && Stage.COMPLETED != stage)) {
      //Onboarding
      if (isNewUser == false && Stage.STAGE_NEW == stage) {
        console.log();
        return <Route path="/" element={<GetStarted />} />;
      }

      return <Route path="/" element={<Onboarding />} />;
    }
    if (isNewUser == false && Stage.COMPLETED == stage) {
      //Dashboard
      return <Route path="/" element={<Dashboard />} />;
    }
    if (isNewUser == null) {
      return <Route path="/" element={<SplashScreen />} />;
    }
  };

  return (
    <React.StrictMode>
      <Provider store={store}>
        <QueryClientProvider client={queryClient}>
          <TooltipProvider>
            <HashRouter>
              <Toaster />
              <Sonner />
              <Routes>
                {defaultActivePage()}
                <Route path="/started" element={<GetStarted />} />
                <Route path="/onboarding" element={<Onboarding />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/search" element={<Search />} />
                <Route path="/saved-supplier" element={<SavedSupplier />} />
                <Route path="/supplier-details" element={<SupplierDetails />} />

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
