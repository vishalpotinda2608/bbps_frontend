import { configureStore } from "@reduxjs/toolkit";
import purchaseOrderReducer from "./slices/purchaseOrderSlice";
import onboardingReducer from "./slices/onboardingSlice";
import supplierReducer from "./slices/supplierSlice";
import searchReducer from "./slices/searchSlice";
import authReducer from "./slices/loginSlice";
import dashboardReducer from "./slices/dashboardSlice";
import errorReducer from "./slices/errorSlice";
import loadingReducer from "./slices/LoadingSlice";
import invoiceReducer from "./slices/invoiceSlice";
import paymentReducer from "./slices/paymentSlice";

export const store = configureStore({
  reducer: {
    purchaseOrder: purchaseOrderReducer,
    onboarding: onboardingReducer,
    supplier: supplierReducer,
    search: searchReducer,
    auth: authReducer,
    dashboard: dashboardReducer,
    error: errorReducer,
    loading: loadingReducer,
    invoice: invoiceReducer,
    payment: paymentReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
