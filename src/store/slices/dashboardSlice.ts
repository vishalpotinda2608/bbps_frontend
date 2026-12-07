import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import dashboardService from "@/services/dashboardService";
import { onBoardingService } from "@/services";

interface Transaction {
  supplierName: string;
  date: string;
  invoiceNumber: string;
  amount: string;
  transactionId: string;
  paymentDate?: string;
  amountPaid?: string | number;
  totalInvoiceAmount?: string | number;
}

interface DuePayment {
  date: string;
  amount: string;
  invoiceNumber: string;
  invoiceId?: string;
  paymentAmount?: string | number;
  amountDue?: string | number;
  supplierId?: string;
  creationDate?: string;
  createdOn?: string;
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
  bankAccounts: any[];
  identifiers: any[];
  documents: any[];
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

interface DashboardLoading {
  purchaseOrder: boolean;
  invoice: boolean;
  proformaInvoice: boolean;
  payment: boolean;
  buyer: boolean;
}

interface DashboardState {
  proformaInvoiceCount: number;
  invoiceCount: number;
  paymentsCount: number;
  purchaseOrderCount: number;
  duePayments: DuePayment[];
  transactions: Transaction[];
  buyerDeails?: BuyerDetails;
  loading: DashboardLoading;
  error: string | null;
}

const initialState: DashboardState = {
  proformaInvoiceCount: 0,
  invoiceCount: 0,
  paymentsCount: 0,
  purchaseOrderCount: 0,
  duePayments: [],
  transactions: [],
  loading: {
    purchaseOrder: false,
    invoice: false,
    proformaInvoice: false,
    payment: false,
    buyer: false,
  },
  error: null,
};

const getCount = (response: any, fallback = 0) =>
  response?.data?.count ?? response?.count ?? fallback;

type DashboardRootState = { dashboard: DashboardState };

const resolveBuyerId = (state: DashboardRootState, buyerId?: string | null) =>
  buyerId ||
  state.dashboard.buyerDeails?.pan?.businesses?.[0]?.b2BIds?.[0]?.b2bId ||
  window.localStorage.getItem("B2B");

export const fetchBuyerDetails = createAsyncThunk<
  BuyerDetails,
  void,
  { rejectValue: string }
>("dashboard/fetchBuyerDetails", async (_, { rejectWithValue }) => {
  try {
    const response: any = await onBoardingService.getReviewDetails();
    if (response?.statusCode === 200 && response?.data) {
      const b2bId = response.data?.pan?.businesses?.[0]?.b2BIds?.[0]?.b2bId;
      if (b2bId) {
        window.localStorage.setItem("B2B", b2bId);
      }
      return response.data as BuyerDetails;
    }
    return rejectWithValue("Failed to fetch buyer details");
  } catch (error: any) {
    return rejectWithValue(error?.message || "Failed to fetch buyer details");
  }
});

export const fetchPurchaseOrderCount = createAsyncThunk<
  number,
  void,
  { rejectValue: string }
>("dashboard/fetchPurchaseOrderCount", async (_, { rejectWithValue }) => {
  try {
    const response: any = await dashboardService.getPurchaseOrderCount();
    return getCount(response, 0);
  } catch (error: any) {
    return rejectWithValue(
      error?.message || "Failed to fetch purchase order count",
    );
  }
});

export const fetchInvoiceCount = createAsyncThunk<
  number,
  void,
  { rejectValue: string }
>("dashboard/fetchInvoiceCount", async (_, { rejectWithValue }) => {
  try {
    const response: any = await dashboardService.getInvoiceCount();
    return getCount(response, 0);
  } catch (error: any) {
    return rejectWithValue(error?.message || "Failed to fetch invoice count");
  }
});

export const fetchProformaInvoiceCount = createAsyncThunk<
  number,
  void,
  { rejectValue: string }
>("dashboard/fetchProformaInvoiceCount", async (_, { rejectWithValue }) => {
  try {
    const response: any = await dashboardService.getProformaInvoiceCount();
    return getCount(response, 0);
  } catch (error: any) {
    return rejectWithValue(
      error?.message || "Failed to fetch proforma invoice count",
    );
  }
});

export const fetchPaymentDetails = createAsyncThunk<
  {
    transactions: Transaction[];
    duePayments: DuePayment[];
    paymentsCount: number;
  },
  string | undefined,
  { state: DashboardRootState; rejectValue: string }
>("dashboard/fetchPaymentDetails", async (buyerId, { getState, rejectWithValue }) => {
  try {
    const b2bId = resolveBuyerId(getState(), buyerId);
    if (!b2bId) {
      return rejectWithValue("Buyer id not available");
    }

    const response: any = await dashboardService.getPaymentDetails(b2bId);
    if (response?.statusCode == 200) {
      const transactions = response?.data?.latestTransactions || [];
      const duePayments = response?.data?.duePayment
        ? [response.data.duePayment]
        : [];
      const dueCount = response?.data?.duePayment ? 1 : 0;
      const txnCount = transactions.length || 0;
      return {
        transactions,
        duePayments,
        paymentsCount: dueCount + txnCount,
      };
    }

    return {
      transactions: [],
      duePayments: [],
      paymentsCount: 0,
    };
  } catch (error: any) {
    return rejectWithValue(error?.message || "Failed to fetch payment details");
  }
});

export const loadDashboard = createAsyncThunk(
  "dashboard/loadDashboard",
  async (_, { dispatch }) => {
  await Promise.all([
    dispatch(fetchPurchaseOrderCount()),
    dispatch(fetchInvoiceCount()),
    dispatch(fetchProformaInvoiceCount()),
  ]);

  const buyerResult = await dispatch(fetchBuyerDetails());
  if (fetchBuyerDetails.fulfilled.match(buyerResult)) {
    const b2bId =
      buyerResult.payload?.pan?.businesses?.[0]?.b2BIds?.[0]?.b2bId;
    await dispatch(fetchPaymentDetails(b2bId));
  } else {
    await dispatch(fetchPaymentDetails(undefined));
  }
});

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
      }>,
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
    setBuyerDetails: (state, action: PayloadAction<BuyerDetails>) => {
      state.buyerDeails = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchBuyerDetails.pending, (state) => {
        state.loading.buyer = true;
        state.error = null;
      })
      .addCase(fetchBuyerDetails.fulfilled, (state, action) => {
        state.loading.buyer = false;
        state.buyerDeails = action.payload;
      })
      .addCase(fetchBuyerDetails.rejected, (state, action) => {
        state.loading.buyer = false;
        state.error = action.payload || "Failed to fetch buyer details";
      })
      .addCase(fetchPurchaseOrderCount.pending, (state) => {
        state.loading.purchaseOrder = true;
      })
      .addCase(fetchPurchaseOrderCount.fulfilled, (state, action) => {
        state.loading.purchaseOrder = false;
        state.purchaseOrderCount = action.payload;
      })
      .addCase(fetchPurchaseOrderCount.rejected, (state) => {
        state.loading.purchaseOrder = false;
        state.purchaseOrderCount = 0;
      })
      .addCase(fetchInvoiceCount.pending, (state) => {
        state.loading.invoice = true;
      })
      .addCase(fetchInvoiceCount.fulfilled, (state, action) => {
        state.loading.invoice = false;
        state.invoiceCount = action.payload;
      })
      .addCase(fetchInvoiceCount.rejected, (state) => {
        state.loading.invoice = false;
        state.invoiceCount = 0;
      })
      .addCase(fetchProformaInvoiceCount.pending, (state) => {
        state.loading.proformaInvoice = true;
      })
      .addCase(fetchProformaInvoiceCount.fulfilled, (state, action) => {
        state.loading.proformaInvoice = false;
        state.proformaInvoiceCount = action.payload;
      })
      .addCase(fetchProformaInvoiceCount.rejected, (state) => {
        state.loading.proformaInvoice = false;
        state.proformaInvoiceCount = 0;
      })
      .addCase(fetchPaymentDetails.pending, (state) => {
        state.loading.payment = true;
      })
      .addCase(fetchPaymentDetails.fulfilled, (state, action) => {
        state.loading.payment = false;
        state.transactions = action.payload.transactions;
        state.duePayments = action.payload.duePayments;
        state.paymentsCount = action.payload.paymentsCount;
      })
      .addCase(fetchPaymentDetails.rejected, (state, action) => {
        state.loading.payment = false;
        state.transactions = [];
        state.duePayments = [];
        state.paymentsCount = 0;
        state.error = action.payload || "Failed to fetch payment details";
      });
  },
});

export const {
  updateDashboardCounts,
  setDuePayments,
  setTransactions,
  setBuyerDetails,
} = dashboardSlice.actions;

export default dashboardSlice.reducer;
