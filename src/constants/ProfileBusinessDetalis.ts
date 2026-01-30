import {
  updateAddress,
  updateBankAccountDetails,
  updateBusinessDetails,
  updateBusinessIdentifier,
  updateOtherDetails,
} from "@/store/slices/onboardingSlice";
import {
  BUSINESS_TYPE_OPTIONS,
  LINE_OF_BUSINESS_OPTIONS,
  ADDRESS_TYPE,
  STATE_OPTIONS,
} from "./onboarding";
import {
  ACCO_REGEX,
  ALPHABET_REGEX,
  CIN_REGEX,
  DIN_REGEX,
  EMAIL_REGEX,
  GSTIN_REGEX,
  IFSC_REGEX,
  MOBILE_REGEX,
  PIN_REGEX,
} from "./regex";

export const BusinessDetailsObj = {
  legalBusinessName: "Legal Business Name",
  brandName: "Brand Name",
  contactNumber: "Contact Number",
  primaryEmail: "Primary Email",
  businessType: "Business Type",
  lineOfBusiness: "Line Of Business",
  b2bId: "B2B Id",
  panNumber: "PAN",
  nameOnCard: "Registered Name",
  priDocumentType: "Document Type",
  priDocumentId: "Document ID",
  priRegisteredName: "Name as per Document",
  othDocumentType: "Document Type",
  othDocumentId: "Document ID",
  othRegisteredName: "Name as per Document",
  addressType: "Address Type",
  addressLine1: "Address Line 1",
  addressLine2: "Address Line 2",
  city: "City",
  state: "State",
  country: "Country",
  pincode: "PIN Code",
  businessVpa: "Business VPA",
  typeOfAccount: "Account Type",
  ifsc: "IFSC",
  accountNumber: "Account Number",
  beneficiaryName: "Beneficiary Name",
  alternateContNum: "Alternate Contact Number",
  secondaryEmail: "Secondary Email ID",
  cin: "CIN",
  din: "DIN",
};

export const BusinessDetailsTitle = {
  "Business Details": "businessDetails",
  "Business Identifier": "businessIdentifier",
  Address: "address",
  "Bank Account": "bankAccountDetails",
  "Other Details": "otherDetails",
};

export const NonModifiableFieldNames = ["panNumber", "nameOnCard"];

export const RadioFields = ["b2bId"];

export const REGEX_PATTERN = {
  legalBusinessName: ALPHABET_REGEX,
  brandName: ALPHABET_REGEX,
  contactNumber: MOBILE_REGEX,
  pincode: PIN_REGEX,
  ifsc: IFSC_REGEX,
  accountNumber: ACCO_REGEX,
  beneficiaryName: ALPHABET_REGEX,
  priDocumentId: GSTIN_REGEX,
  priRegisteredName: ALPHABET_REGEX,
  othDocumentId: GSTIN_REGEX,
  othRegisteredName: ALPHABET_REGEX,
  secondaryEmail: EMAIL_REGEX,
  primaryEmail: EMAIL_REGEX,
  cin: CIN_REGEX,
  din: DIN_REGEX,
  city: ALPHABET_REGEX,
};

export const DrawerFields = [
  "businessType",
  "lineOfBusiness",
  "priDocumentType",
  "othDocumentType",
  "addressType",
  "state",
  "typeOfAccount",
];

const accountTypeOptions = [
  { label: "SAVINGS", value: "SAVINGS" },
  { label: "CURRENT", value: "CURRENT" },
  { label: "DEFAULT", value: "DEFAULT" },
  { label: "CREDIT", value: "CREDIT" },
  { label: "OVERDRAFT", value: "OVERDRAFT" },
  { label: "LOAN", value: "LOAN" },
  { label: "CHECKING", value: "CHECKING" },
  { label: "BANKWALLET", value: "BANKWALLET" },
  { label: "SOD", value: "SOD" },
  { label: "PPI WALLET", value: "PPI WALLET" },
];

export const dispatchName = {
  businessDetails: updateBusinessDetails,
  businessIdentifier: updateBusinessIdentifier,
  address: updateAddress,
  bankAccountDetails: updateBankAccountDetails,
  otherDetails: updateOtherDetails,
};

export const isRequiredFields = [
  "legalBusinessName",
  "businessType",
  "priDocumentType",
  "priDocumentId",
  "othDocumentType",
  "othDocumentId",
  "addressType",
  "addressLine1",
  "city",
  "state",
  "pincode",
  "typeOfAccount",
  "ifsc",
  "accountNumber",
  "beneficiaryName",
  "primaryEmail",
];

export const DrawerFieldAllVals = {
  businessType: BUSINESS_TYPE_OPTIONS,
  lineOfBusiness: LINE_OF_BUSINESS_OPTIONS,
  priDocumentType: LINE_OF_BUSINESS_OPTIONS,
  othDocumentType: LINE_OF_BUSINESS_OPTIONS,
  addressType: ADDRESS_TYPE,
  state: STATE_OPTIONS,
  typeOfAccount: accountTypeOptions,
};

export const EditableFields = {
  brandName:'businessDetails',
  addressType: "address",
  addressLine1: "address",
  addressLine2: "address",
  country: "address",
  state: "address",
  city: "address",
  pincode: "address",
  businessVpa: "bankAccountDetails",
  typeOfAccount: "bankAccountDetails",
  ifsc: "bankAccountDetails",
  accountNumber: "bankAccountDetails",
  beneficiaryName: "bankAccountDetails",
  alternateContNum: "otherDetails",
};

export const NewGroupFields = {
  "Address Type": "Address",
  "Business VPA": "Bank Account"
}
