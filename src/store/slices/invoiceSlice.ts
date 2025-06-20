
import { createSlice, PayloadAction } from '@reduxjs/toolkit';


const initialState: any = {
    invoiceParams:{
        invoiceId:'',
        type:''
    }
};

const invoiceSlice = createSlice({
  name: 'invoice',
  initialState,
  reducers: {
    setInvoiceParams: (state, action: PayloadAction<any>) => {
      state.invoiceParams = action.payload;
    }
  },
});

export const { setInvoiceParams } = invoiceSlice.actions;

export default invoiceSlice.reducer;
