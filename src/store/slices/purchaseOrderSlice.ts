import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// Define types for our state
interface PurchaseOrderState {
  purchaseInformation: {
    poNumber: string;
    orderDate: string;
    deliveryDate: string;
    supplierName: string;
    supplierCode: string;
    contactPerson: string;
    contactNumber: string;
    productAsService: boolean;
    placeOfSupply: string;
    addressType: string;
    addressType1: string;
    addressType2: string;
    city: string;
    state: string;
    country: string;
    pinCode: string;
  };
  itemDetails: {
    items: Array<{
      id: string;
      itemName: string;
      quantity: number;
      unit: string;
      deliveryDate: string;
    }>;
  };
  qualityDetails: {
    quality: string;
    specifications: string;
    certifications: string[];
  };
  itemPricing: {
    basePrice: number;
    taxes: number;
    totalPrice: number;
    currency: string;
    paymentTerms: string;
  };
  otherDetails: {
    notes: string;
    attachments: string[];
    terms: string;
  };
  loading: boolean;
  error: string | null;
}

// Initial state
const initialState: PurchaseOrderState = {
  purchaseInformation: {
    poNumber: 'Po3098403',
    orderDate: '12-12-2015',
    deliveryDate: '12-12-2015',
    supplierName: 'Vishal',
    supplierCode: '34o7',
    contactPerson: '374',
    contactNumber: '324o370',
    productAsService: false,
    placeOfSupply: '',
    addressType: '',
    addressType1: '',
    addressType2: '',
    city: '',
    state: '',
    country: 'India',
    pinCode: '',
  },
  itemDetails: {
    items: [],
  },
  qualityDetails: {
    quality: '',
    specifications: '',
    certifications: [],
  },
  itemPricing: {
    basePrice: 0,
    taxes: 0,
    totalPrice: 0,
    currency: 'INR',
    paymentTerms: '',
  },
  otherDetails: {
    notes: '',
    attachments: [],
    terms: '',
  },
  loading: false,
  error: null,
};

// Create slice
const purchaseOrderSlice = createSlice({
  name: 'purchaseOrder',
  initialState,
  reducers: {
    updatePurchaseInfo: (state, action: PayloadAction<Partial<PurchaseOrderState['purchaseInformation']>>) => {
      state.purchaseInformation = { ...state.purchaseInformation, ...action.payload };
    },
    updateItemDetails: (state, action: PayloadAction<PurchaseOrderState['itemDetails']>) => {
      state.itemDetails = action.payload;
    },
    updateQualityDetails: (state, action: PayloadAction<PurchaseOrderState['qualityDetails']>) => {
      state.qualityDetails = action.payload;
    },
    updateItemPricing: (state, action: PayloadAction<PurchaseOrderState['itemPricing']>) => {
      state.itemPricing = action.payload;
    },
    updateOtherDetails: (state, action: PayloadAction<PurchaseOrderState['otherDetails']>) => {
      state.otherDetails = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    resetPurchaseOrder: (state) => {
      return initialState;
    },
  },
});

export const { 
  updatePurchaseInfo, 
  updateItemDetails, 
  updateQualityDetails, 
  updateItemPricing, 
  updateOtherDetails,
  setLoading,
  setError,
  resetPurchaseOrder
} = purchaseOrderSlice.actions;

export default purchaseOrderSlice.reducer;
