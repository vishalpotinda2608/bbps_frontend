import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface PaymentState {
  dueInvoiceCartDetails: DueInvoiceCartDetails[];
  currentStep: number;
  completeCartDetails: CompleteCartDetails;
  invoiceHistory: InvoiceHistory[];
}

export interface DueInvoiceCartDetails {
  supplierName: string;
  invoiceNumber: string;
  creationDate: string;
  paymentAmount: string;
  dueDate: string;
}

interface CompleteCartDetails {
  supplierName: string;
  invoiceNumber: string;
  creationDate: string;
  dueDate: string;
  paymentAmount: string;
  poNumber: string;
  poDate: string;
  paymentDueDate: string;
  paymentMethod: string;
  paymentReferenceNumber?: string;
}

export interface InvoiceHistory {
  invoiceNumber: string;
  totalInvoiceAmount: string;
  paymentStatus: string;
  paymentDate: string;
  transactionId: string
}

const initialState: PaymentState = {
  currentStep: 0,
  // invoiceCartDetails: {
  //   supplierName: "",
  //   invoiceNumber: "",
  //   creationDate: "",
  //   dueDate: "",
  //   paymentAmount: "",
  // },
  dueInvoiceCartDetails: [],
  completeCartDetails: {
    supplierName: "",
    invoiceNumber: "",
    creationDate: "",
    dueDate: "",
    paymentAmount: "",
    poNumber: "",
    poDate: "",
    paymentDueDate: "",
    paymentMethod: "",
    paymentReferenceNumber: "",
  },
  invoiceHistory: [],
};

const paymentSlice = createSlice({
  name: "payment",
  initialState,
  reducers: {
    updatePaymentStep: (state, action: PayloadAction<number>) => {
      state.currentStep = action.payload;
    },
    updateDueInvoiceCartDetails: (
      state,
      action: PayloadAction<Partial<DueInvoiceCartDetails[]>>
    ) => {
      state.dueInvoiceCartDetails = {
        ...state.dueInvoiceCartDetails,
        ...action.payload,
      };
    },
    updateCompleteCartDetails: (
      state,
      action: PayloadAction<Partial<CompleteCartDetails>>
    ) => {
      state.completeCartDetails = {
        ...state.completeCartDetails,
        ...action.payload,
      };
    },
    updateInvoiceHistory: (
      state,
      action: PayloadAction<Partial<InvoiceHistory[]>>
    ) => {
      state.invoiceHistory = {
        ...state.invoiceHistory,
        ...action.payload,
      };
    },
  },
});

export const {
  updatePaymentStep,
  updateDueInvoiceCartDetails,
  updateCompleteCartDetails,
  updateInvoiceHistory,
} = paymentSlice.actions;

export default paymentSlice.reducer;
