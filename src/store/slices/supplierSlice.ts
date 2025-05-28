
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface Supplier {
  id: number;
  legalName: string;
  brandName: string;
  contactNumber: string;
  email: string;
  businessLine: string;
  state: string;
  pin: string;
  status: string;
}

interface SupplierState {
  suppliers: Supplier[];
  selectedSupplier: Supplier | null;
}

const initialState: SupplierState = {
  suppliers: [],
  selectedSupplier: null,
};

const supplierSlice = createSlice({
  name: 'supplier',
  initialState,
  reducers: {
    setSuppliers: (state, action: PayloadAction<Supplier[]>) => {
      state.suppliers = action.payload;
    },
    addSupplier: (state, action: PayloadAction<Supplier>) => {
      state.suppliers.push(action.payload);
    },
    selectSupplier: (state, action: PayloadAction<Supplier | null>) => {
      state.selectedSupplier = action.payload;
    },
  },
});

export const { setSuppliers, addSupplier, selectSupplier } = supplierSlice.actions;

export default supplierSlice.reducer;
