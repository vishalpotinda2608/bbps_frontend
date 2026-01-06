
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
  isSupplier:boolean;
  supplierId:string;
}

const initialState: SupplierState = {
  suppliers: [],
  selectedSupplier: null,
  isSupplier:false,
  supplierId:null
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

    setIsSupplier:(state,action:PayloadAction<boolean | null>)=>{
      state.isSupplier=action.payload;
    },
    setSupplierId:(state,action:PayloadAction<string | null>)=>{
      state.supplierId=action.payload;
    }

  },
});

export const { setSuppliers, addSupplier, selectSupplier ,setIsSupplier,setSupplierId} = supplierSlice.actions;

export default supplierSlice.reducer;
