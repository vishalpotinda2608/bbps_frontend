import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { isMockMode, MOCK_BUYER_B2B_ID, MOCK_BUSINESS_ID, MOCK_MOBILE } from "@/mock/config";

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

const demoOnboarding = {
  businessDetails: {
    legalBusinessName: "Acme Traders Pvt Ltd",
    brandName: "Acme",
    contactNumber: MOCK_MOBILE,
    primaryEmail: "ops@acme.com",
    businessType: "SMALL",
    lineOfBusiness: "Electronics",
    b2bId: MOCK_BUYER_B2B_ID,
    businessId: MOCK_BUSINESS_ID,
    isEdit: false,
  },
  businessIdentifier: {
    priDocumentType: "GSTIN",
    priDocumentId: "29AAAAA0000A1Z5",
    priRegisteredName: "Acme Traders Pvt Ltd",
    othDocumentType: "TAN",
    othDocumentId: "BLRA12345B",
    othRegisteredName: "Acme Traders Pvt Ltd",
    isEdit: false,
  },
  address: {
    addressType: "REGISTERED_ADDRESS",
    addressLine1: "123 MG Road",
    addressLine2: "Near Metro Station",
    city: "Bengaluru",
    state: "KARNATAKA",
    country: "INDIA",
    pincode: "560001",
    isEdit: false,
  },
  bankAccountDetails: {
    businessVpa: "acme@upi",
    typeOfAccount: "CURRENT",
    ifsc: "HDFC0001234",
    accountNumber: "123456789012",
    beneficiaryName: "Acme Traders",
    isEdit: false,
  },
  otherDetails: {
    alternateContNum: "9123456780",
    secondaryEmail: "ops@acme.com",
    cin: "U12345KA2020PTC000001",
    din: "01234567",
    isEdit: false,
  },
  panValidation: {
    buyerMobileNum: MOCK_MOBILE,
    panNumber: "ABCCE1234F",
    nameOnCard: "Acme Traders Pvt Ltd",
    mobileNumber: MOCK_MOBILE,
    doesUserExist: false,
  },
  documents: [
    { documentName: "PAN", value: "doc-pan-001" },
    { documentName: "GSTIN", value: "doc-gstin-001" },
  ],
};

const initialState: OnboardingState = {
  businessDetails: isMockMode
    ? demoOnboarding.businessDetails
    : {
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
  businessIdentifier: isMockMode
    ? demoOnboarding.businessIdentifier
    : {
    priDocumentType: "",
    priDocumentId: "",
    priRegisteredName: "",
    othDocumentType: "",
    othDocumentId: "",
    othRegisteredName: "",
    isEdit:false
  },
  address: isMockMode
    ? demoOnboarding.address
    : {
    addressType: "",
    addressLine1: "",
    addressLine2: "",
    city: "",
    state: "",
    country: "",
    pincode: "",
    isEdit:false
  },
  bankAccountDetails: isMockMode
    ? demoOnboarding.bankAccountDetails
    : {
    businessVpa: "",
    typeOfAccount: "",
    ifsc: "",
    accountNumber: "",
    beneficiaryName: "",
    isEdit:false
  },
  otherDetails: isMockMode
    ? demoOnboarding.otherDetails
    : {
    alternateContNum: "",
    // priEmail: "",
    secondaryEmail: "",
    cin: "",
    din: "",
    isEdit:false
  },
  panValidation: isMockMode
    ? demoOnboarding.panValidation
    : {
    buyerMobileNum: "",
    panNumber: "",
    nameOnCard: "",
    mobileNumber: "",
    doesUserExist: false,
    
  },
  location: {
    isLocationSet: false,
  },
  documents: isMockMode ? demoOnboarding.documents : [],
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
