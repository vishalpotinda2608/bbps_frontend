
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface Transaction {
  supplierName: string;
  date: string;
  invoiceNumber: string;
  amount: string;
  transactionId: string;
}

interface DuePayment {
  date: string;
  amount: string;
  invoiceNumber: string;
}

interface DashboardState {
  proformaInvoiceCount: number;
  invoiceCount: number;
  paymentsCount: number;
  purchaseOrderCount: number;
  duePayments: DuePayment[];
  transactions: Transaction[];
}

const initialState: DashboardState = {
  proformaInvoiceCount: 10,
  invoiceCount: 12,
  paymentsCount: 10,
  purchaseOrderCount: 10,
  duePayments: [
    {
      date: "Wed, 5 Jul 2024, 11:00pm",
      amount: "₹ 5,00,000/-",
      invoiceNumber: "123",
    }
  ],
  transactions: [
    {
      supplierName: "Diwakar Patel",
      date: "Wed, 5 Jul 2024, 11:00pm",
      invoiceNumber: "123",
      amount: "₹ 1,50,000/-",
      transactionId: "f1e4d49a-563x-5678",
    },
    {
      supplierName: "Diwakar Patel",
      date: "Wed, 5 Jul 2024, 11:00pm",
      invoiceNumber: "001232",
      amount: "₹ 1,50,000/-",
      transactionId: "f1e4d49a-563x-5678",
    },
  ],
};

const dashboardSlice = createSlice({
  name: "dashboard",
  initialState,
  reducers: {
    updateDashboardCounts: (
      state,
      action: PayloadAction<{
        proformaInvoice?: number;
        invoice?: number;
        payments?: number;
        purchaseOrder?: number;
      }>
    ) => {
      if (action.payload.proformaInvoice !== undefined) {
        state.proformaInvoiceCount = action.payload.proformaInvoice;
      }
      if (action.payload.invoice !== undefined) {
        state.invoiceCount = action.payload.invoice;
      }
      if (action.payload.payments !== undefined) {
        state.paymentsCount = action.payload.payments;
      }
      if (action.payload.purchaseOrder !== undefined) {
        state.purchaseOrderCount = action.payload.purchaseOrder;
      }
    },
    setDuePayments: (state, action: PayloadAction<DuePayment[]>) => {
      state.duePayments = action.payload;
    },
    setTransactions: (state, action: PayloadAction<Transaction[]>) => {
      state.transactions = action.payload;
    },
  },
});

export const { updateDashboardCounts, setDuePayments, setTransactions } = dashboardSlice.actions;

export default dashboardSlice.reducer;
