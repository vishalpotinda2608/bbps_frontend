
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface BusinessDetails {
  legalBusinessName: string;
  brandName: string;
  contactNumber: string;
  businessType: string;
  lineOfBusiness: string;
  b2bId: string;
}

interface Address {
  addressType: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  state: string;
  country: string;
  pincode: string;
}

interface OnboardingState {
  businessDetails: BusinessDetails;
  address: Address;
  isPanVerified: boolean;
  currentStep: number;
}

const initialState: OnboardingState = {
  businessDetails: {
    legalBusinessName: '',
    brandName: '',
    contactNumber: '',
    businessType: '',
    lineOfBusiness: '',
    b2bId: '',
  },
  address: {
    addressType: '',
    addressLine1: '',
    addressLine2: '',
    city: '',
    state: '',
    country: 'India',
    pincode: '',
  },
  isPanVerified: false,
  currentStep: 0,
};

const onboardingSlice = createSlice({
  name: 'onboarding',
  initialState,
  reducers: {
    updateBusinessDetails: (state, action: PayloadAction<Partial<BusinessDetails>>) => {
      state.businessDetails = { ...state.businessDetails, ...action.payload };
    },
    updateAddress: (state, action: PayloadAction<Partial<Address>>) => {
      state.address = { ...state.address, ...action.payload };
    },
    setPanVerified: (state, action: PayloadAction<boolean>) => {
      state.isPanVerified = action.payload;
    },
    setCurrentStep: (state, action: PayloadAction<number>) => {
      state.currentStep = action.payload;
    },
  },
});

export const { updateBusinessDetails, updateAddress, setPanVerified, setCurrentStep } = onboardingSlice.actions;

export default onboardingSlice.reducer;
