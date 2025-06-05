
import { configureStore } from '@reduxjs/toolkit';
import purchaseOrderReducer from './slices/purchaseOrderSlice';
import onboardingReducer from './slices/onboardingSlice';
import supplierReducer from './slices/supplierSlice';
import searchReducer from './slices/searchSlice';
import authReducer from './slices/loginSlice';
import dashboardReducer from './slices/dashboardSlice';
import errorReducer from './slices/errorSlice'

export const store = configureStore({
  reducer: {
    purchaseOrder: purchaseOrderReducer,
    onboarding: onboardingReducer,
    supplier: supplierReducer,
    search: searchReducer,
    auth: authReducer,
    dashboard: dashboardReducer,
    error: errorReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
