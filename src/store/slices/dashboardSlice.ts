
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

export interface BuyerDetails {
  mobile: string;
  alternateMobile: string | null;
  primaryEmail: string | null;
  contactDetails: ContactDetail[];
  profileStatus: string;
  userStatus: string;
  appName: string;
  created: string;
  createdBy: string | null;
  updated: string;
  updatedBy: string | null;
  deviceId: string;
  stage: string;
  pan: PanDetails;
}

export interface ContactDetail {
  contactType: string;
  countryCode: string;
  phoneNumber: string;
  email: string;
  primaryContact: boolean;
}

export interface PanDetails {
  panNumber: string;
  panType: string;
  registeredName: string;
  panVerified: boolean;
  created: string;
  updated: string;
  businesses: Business[];
}

export interface Business {
  businessId: string;
  legalBusinessName: string;
  brandName: string;
  contactNumber: string;
  businessType: string;
  lineOfBusiness: string;
  b2bId: string | null;
  businessVerified: boolean;
  cin: string | null;
  din: string | null;
  created: string;
  updated: string;
  address: Address;
  b2BIds: B2BId[];
  bankAccounts: any[]; // Specify structure if known
  identifiers: any[];  // Specify structure if known
  documents: any[];    // Specify structure if known
}

export interface Address {
  addressType: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  state: string;
  country: string;
  pincode: string;
  businessAddressVerified: boolean;
  created: string;
  updated: string;
}

export interface B2BId {
  b2bId: string;
  primaryIdentifier: string | null;
  type: string;
  status: string;
  bankAccount: any | null; 
  created: string;
  lastUpdated: string;
  default: boolean;
}


interface DashboardState {
  proformaInvoiceCount: number;
  invoiceCount: number;
  paymentsCount: number;
  purchaseOrderCount: number;
  duePayments: DuePayment[];
  transactions: Transaction[];
  buyerDeails?:BuyerDetails;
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

    setBuyerDetails:(state,action:PayloadAction<BuyerDetails>)=>{
      state.buyerDeails=action.payload;
    }
  },
});

export const { updateDashboardCounts, setDuePayments, setTransactions,setBuyerDetails } = dashboardSlice.actions;

export default dashboardSlice.reducer;
