import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface Location {
  isLocationSet: boolean;
}

interface BusinessDetails {
  legalBusinessName: string;
  brandName: string;
  contactNumber: string;
  primaryEmail: string;
  businessType: string;
  lineOfBusiness: string;
  b2bId: any;
  businessId: string;
  isEdit?:boolean;
  
  
}

interface BusinessIdentifier {
  priDocumentType: string;
  priDocumentId: string;
  priRegisteredName: string;
  othDocumentType: string;
  othDocumentId: string;
  othRegisteredName: string;
  isEdit?:boolean;
}

interface Address {
  addressType: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  state: string;
  country: string;
  pincode: string;
  isEdit?:boolean;
}

interface BankAccountDetails {
  businessVpa: string;
  typeOfAccount: string;
  ifsc: string;
  accountNumber: string;
  beneficiaryName: string;
  isEdit?:boolean;
}

interface OtherDetails {
  alternateContNum: string;
  // priEmail: string;
  secondaryEmail: string;
  cin: string;
  din: string;
  isEdit?:boolean;
}

interface PanValidation {
  buyerMobileNum: string;
  panNumber: string;
  nameOnCard: string;
  mobileNumber: string;
  doesUserExist: boolean;
}

interface Document {
  documentName: string;
  value: string;
  isEdit?:boolean;
}

interface OnboardingState {
  businessDetails: BusinessDetails;
  businessIdentifier: BusinessIdentifier;
  address: Address;
  bankAccountDetails: BankAccountDetails;
  otherDetails: OtherDetails;
  isPanVerified: boolean;
  currentStep: number | null;
  panNumber: string;
  panValidation: PanValidation;
  location: Location;
  documents: Document[];
}

const initialState: OnboardingState = {
  businessDetails: {
    legalBusinessName: "",
    brandName: "",
    contactNumber: "",
    primaryEmail: "",
    businessType: "",
    lineOfBusiness: "",
    b2bId: "",
    businessId: "",
    isEdit:false
   
  },
  businessIdentifier: {
    priDocumentType: "",
    priDocumentId: "",
    priRegisteredName: "",
    othDocumentType: "",
    othDocumentId: "",
    othRegisteredName: "",
    isEdit:false
  },
  address: {
    addressType: "",
    addressLine1: "",
    addressLine2: "",
    city: "",
    state: "",
    country: "",
    pincode: "",
    isEdit:false
  },
  bankAccountDetails: {
    businessVpa: "",
    typeOfAccount: "",
    ifsc: "",
    accountNumber: "",
    beneficiaryName: "",
    isEdit:false
  },
  otherDetails: {
    alternateContNum: "",
    // priEmail: "",
    secondaryEmail: "",
    cin: "",
    din: "",
    isEdit:false
  },
  panValidation: {
    buyerMobileNum: "",
    panNumber: "",
    nameOnCard: "",
    mobileNumber: "",
    doesUserExist: false,
    
  },
  location: {
    isLocationSet: false,
  },
  documents: [],
  isPanVerified: false,
  currentStep: null,
  panNumber: "",
};

const onboardingSlice = createSlice({
  name: "onboarding",
  initialState,
  reducers: {
    updateBusinessDetails: (
      state,
      action: PayloadAction<Partial<BusinessDetails>>
    ) => {
      console.log(action.payload)
      state.businessDetails = { ...state.businessDetails, ...action.payload };
    },
    updateBusinessIdentifier: (
      state,
      action: PayloadAction<Partial<BusinessIdentifier>>
    ) => {
      state.businessIdentifier = {
        ...state.businessIdentifier,
        ...action.payload,
      };
    },
    updateAddress: (state, action: PayloadAction<Partial<Address>>) => {
      state.address = { ...state.address, ...action.payload };
    },
    updateBankAccountDetails: (
      state,
      action: PayloadAction<Partial<BankAccountDetails>>
    ) => {
      state.bankAccountDetails = {
        ...state.bankAccountDetails,
        ...action.payload,
      };
    },
    updateOtherDetails: (
      state,
      action: PayloadAction<Partial<OtherDetails>>
    ) => {
      console.log(action.payload)
      state.otherDetails = {
        ...state.otherDetails,
        ...action.payload,
      };
    },
    updatePanValidation: (
      state,
      action: PayloadAction<Partial<PanValidation>>
    ) => {
      state.panValidation = {
        ...state.panValidation,
        ...action.payload,
      };
    },
    setPanVerified: (state, action: PayloadAction<boolean>) => {
      state.isPanVerified = action.payload;
    },
    setCurrentStep: (state, action: PayloadAction<number>) => {
      state.currentStep = action.payload;
    },
    setPanNumber: (state, action: PayloadAction<string>) => {
      state.panNumber = action.payload;
    },
    updateLocation: (state, action: PayloadAction<boolean>) => {
      state.location.isLocationSet = action.payload;
    },
    updateDocument: (state, action: PayloadAction<Partial<Document[]>>) => {
      if (state.documents.length == 0) {
        state.documents = [...action.payload];
      } else {
        let tempDocu = state.documents;
        // let docum: any;
        for (const docum of action.payload) {
          console.log("------------------------ The docum is ",docum)
          tempDocu = tempDocu.filter(
            (docu) => docu.documentName != docum.documentName
          );
        }
        state.documents = [...tempDocu, ...action.payload];
      }
    },
  },
});

export const {
  updateBusinessDetails,
  updateBusinessIdentifier,
  updateAddress,
  updateBankAccountDetails,
  updateOtherDetails,
  updatePanValidation,
  setPanVerified,
  setCurrentStep,
  setPanNumber,
  updateLocation,
  updateDocument,
} = onboardingSlice.actions;

export default onboardingSlice.reducer;
