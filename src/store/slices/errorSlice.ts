import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface ErrorDetails {
  title: string | null;
  displayError: string | null;
  success: boolean | null
}

interface ErrorState {
  errorDetails: ErrorDetails;
}

const initialState: ErrorState = {
  errorDetails: {
    title: null,
    displayError: null,
    success: null
  },
};

const errorSlice = createSlice({
  name: "error",
  initialState,
  reducers: {
    updateErrorDetails: (
      state,
      action: PayloadAction<Partial<ErrorDetails>>
    ) => {
      state.errorDetails = { ...state.errorDetails, ...action.payload };
    },
  },
});

export const { updateErrorDetails } = errorSlice.actions;

export default errorSlice.reducer
