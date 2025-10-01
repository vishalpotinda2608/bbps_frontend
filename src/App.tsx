import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import React, { useEffect, useState } from "react";
import Dashboard from "./pages/Dashboard";
import NotFound from "./pages/NotFound";
import Onboarding from "./pages/Onboarding";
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
import { httpClient, onBoardingService } from "./services";
import { AUTH_TOKEN } from "./services/endpoint";
import Invoice from "./pages/Invoice";
import InvoiceDetails from "./pages/InvoiceDetails";
import SavedSupplier from "./pages/SavedSupplier";
import StepperDemo from "./components/ui/stepers/animated-onboarding-stepper";
import StepperDemo2 from "./components/ui/stepers/animated-onboardin-steeper2";
import CircularIndeterminate from "./components/LoadingSpinner";
// import Payment from "./pages/Payment";
// import PaymentV2 from "./pages/PaymentV2";
import PaymentMethodSelection from "./pages/PaymentMethodSelection";
// import Payment from "./pages/Payment";
import PaymentV2 from "./pages/PaymentV2";
import Transactions from "./pages/Transactions";
import AnimatedSteppers from "./components/ui/stepers/AnimatedSteppers";
import ProfomaInvoice from "./pages/ProfomaInvoice";
import ProfomaInvoiceDetails from "./pages/ProfomatInvoiceDetails";
import Notifications from "./pages/Notifications";
import PaymentHistory from "./pages/paymentHistory";
import { updateLocation } from "./store/slices/onboardingSlice";
import { setNewUser } from "./store/slices/loginSlice";
import { updateLoadingDetails } from "./store/slices/LoadingSlice";
import { BHARAT_CONNECT } from "@/constants/images";
import LoadingScreen from "./utils/LoadingHome";
import PaymentStatusPage from "./pages/PaymentConfirmationScreen";
import OnlinePayment from "./pages/OnlinePayment";
import Login from "./pages/Login";

Modal.setAppElement("#root");

// export const queryClient = new QueryClient({
//   defaultOptions: {
//     queries: {
//       refetchOnWindowFocus: false,
//       retry: 1,
//       staleTime: 5 * 60 * 1000, // 5 minutes
//     },
//   },
// });

export const queryClient = new QueryClient();

const App = () => {
  const { isNewUser } = useAppSelector((state) => state.auth);
  const { location } = useAppSelector((state) => state.onboarding);
  const [isLoading, setIsLoading] = useState(true);

  console.log(
    "------------------------------- The Value Of isNewUser is ",
    isNewUser
  );
  console.log(
    "------------------------------- The Value Of isLoading is ",
    isLoading
  );
  const dispatch = useAppDispatch();

  useEffect(() => {
    // navigator.geolocation.getCurrentPosition((location) => {
    let location = {
      "accuracy": 13.27,
      "altitude": null,
      "altitudeAccuracy": null,
      "heading": null,
      "latitude": 19.1981882,
      "longitude": 72.9477347,
      "speed": null
    }
    window.localStorage.setItem("location", JSON.stringify(location));
    // setPremDefault(true)
    dispatch(
      updateLocation(
        window.localStorage.getItem("location") != null ||
          window.localStorage.getItem("location") != ""
          ? true
          : false
      )
    );
    // setisFirstLoad(true);
    // });
  }, []);

  // useEffect(() => {
  //   const getUserExist = async () => {
  //     const userExistResponse = await onBoardingService.checkUser();
  //     dispatch(setNewUser({ isNewUser: userExistResponse.data.userExists }));
  //   };
  //   getUserExist();
  // });

  useEffect(() => {
    console.log("--------------------------running--------------------------");
    const getToken = async () => {
      // const response = await httpClient.post(
      //   AUTH_TOKEN,
      //   {
      //     mobileNumber: "9988776655",
      //     requestToken: "sample-token-123",
      //     deviceId: "device-abc-123",
      //   },
      //   {
      //     headers: {
      //       "X-Parent-App": "phone_pe",
      //     },
      //   }
      // );
      // console.log(
      //   "---------------------------------------- response",
      //   response
      // );
      window.localStorage.setItem("auth_token", "response.data.data.accessToken");

      // const userExistResponse = await onBoardingService.checkUser();
      // For redirecting directly to dashboard
      // dispatch(setNewUser({ isNewUser: !userExistResponse.data.userExists }));
      // For redirecting to onboarding
      dispatch(setNewUser({ isNewUser: isNewUser }));
    };
    getToken();
  }, [location.isLocationSet]);

  // if (isNewUser == null || isLoading) {
  //   // dispatch(updateLoadingDetails({ isLoading: true }));
  //   return (
  //     <>
  //       <LoadingScreen
  //         setIsLoading={(valu) => setIsLoading(valu)}
  //         isLoading={isNewUser == null}
  //         // isFadeOut={false}
  //       />
  //     </>
  //   );
  // }
  // dispatch(updateLoadingDetails({ isLoading: false }));
  return (
    <React.StrictMode>
      <Provider store={store}>
        <QueryClientProvider client={queryClient}>
          <TooltipProvider>
            <BrowserRouter>
              <Toaster />
              <Sonner />
              {/* <CircularIndeterminate /> */}
              <Routes>
                {isNewUser == null && (
                  <Route path="/" element={<Login />}></Route>
                )}
                {isNewUser == true && (
                  <Route path="/" element={<Onboarding />} />
                )}
                {isNewUser == false && (
                  <Route path="/" element={<Dashboard />} />
                )}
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
            </BrowserRouter>
          </TooltipProvider>
        </QueryClientProvider>
      </Provider>
    </React.StrictMode>
  );
};

export default App;
