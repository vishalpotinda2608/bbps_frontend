import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface LoadingDetails {
  isLoading: boolean;
}

interface ErrorState {
  loadingDetails: LoadingDetails;
}

const initialState: ErrorState = {
  loadingDetails: {
    isLoading: false
  },
};

const loadingSclice = createSlice({
  name: "loading",
  initialState,
  reducers: {
    updateLoadingDetails: (
      state,
      action: PayloadAction<Partial<LoadingDetails>>
    ) => {
      state.loadingDetails = { ...state.loadingDetails, ...action.payload };
    },
  },
});

export const { updateLoadingDetails } = loadingSclice.actions;

export default loadingSclice.reducer