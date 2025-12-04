// const BUSINESS_TYPE_OPTIONS = [
//   { value: "sole_proprietorship", label: "Sole Proprietorship" },
//   { value: "body_of_individuals", label: "Body of Individuals" },
//   { value: "association_of_persons", label: "Association of Persons" },
//   { value: "hindu_undivided_family", label: "Hindu Undivided Family" },
//   { value: "pvt_ltd_company", label: "Pvt/Public Limited Company" },
//   { value: "llp", label: "Limited Liability Partnership" },
//   { value: "partnership_firm", label: "Partnership Firm" },
//   { value: "trust", label: "Trust" },
//   { value: "government_agency", label: "Government Agency" },
//   { value: "local_authority", label: "Local Authority" },
//   {
//     value: "artificial_juridical_person",
//     label: "Artificial Juridical Person",
//   },
// ];

import {
  ONBOARDING_ADDRESS,
  ONBOARDING_BANK,
  ONBOARDING_BUSINESS,
  ONBOARDING_DOCUMENT,
  ONBOARDING_IDENTIFIER,
  ONBOARDING_OTHER,
  ONBOARDING_REVIEW,
} from "./images";

const BUSINESS_TYPE_OPTIONS = [
  // { value: "Sole Proprietorship", label: "Sole Proprietorship" },
  // { value: "Body of Individuals", label: "Body of Individuals" },
  // { value: "Association of Persons", label: "Association of Persons" },
  // { value: "Hindu Undivided Family", label: "Hindu Undivided Family" },
  // { value: "Pvt/Public Limited Company", label: "Pvt/Public Limited Company" },
  // {
  //   value: "Limited Liability Partnership",
  //   label: "Limited Liability Partnership",
  // },
  // { value: "Partnership Firm", label: "Partnership Firm" },
  // { value: "Trust", label: "Trust" },
  // { value: "Government Agency", label: "Government Agency" },
  // { value: "Local Authority", label: "Local Authority" },
  // {
  //   value: "Artificial Juridical Person",
  //   label: "Artificial Juridical Person",
  // },

  { value: "MICRO", label: "MICRO" },
  { value: "SMALL", label: "SMALL" },
  { value: "MEDIUM", label: "MEDIUM" },
  { value: "LARGE", label: "LARGE" },
];

const LINE_OF_BUSINESS_OPTIONS = [
  { label: "GSTIN", value: "GSTIN" },
  { label: "UDYAM", value: "UDYAM" },
  {
    label: "SHOP ESTABLISHMENT CERTIFICATE",
    value: "SHOP ESTABLISHMENT CERTIFICATE",
  },
  { label: "TAN", value: "TAN" },
  { label: "IEC", value: "IEC" },
  { label: "FACTORY LICENSE NUMBER", value: "FACTORY LICENSE NUMBER" },
  { label: "DRUG LICENSE NUMBER", value: "DRUG LICENSE NUMBER" },
  { label: "TOURISM LICENSE NUMBER", value: "TOURISM LICENSE NUMBER" },
  { label: "FDA", value: "FDA" },
  { label: "FSSAI", value: "FSSAI" },
  {
    label: "HEALTH AND TRADE LICENSE NUMBER",
    value: "HEALTH AND TRADE LICENSE NUMBER",
  },
  { label: "LABOR LICENSE NUMBER", value: "LABOR LICENSE NUMBER" },
  {
    label: "BROADCASTING AND TELECOM LICENSE NUMBER",
    value: "BROADCASTING AND TELECOM LICENSE NUMBER",
  },
];

const ONBOARDING_STEPS = [
  {
    label: "Business Details",
    logo: ONBOARDING_BUSINESS,
    nestStep: "Next Step: Business Identifier",
  },
  {
    label: "Business Identifier",
    logo: ONBOARDING_IDENTIFIER,
    nestStep: "Next Step: Address",
  },
  {
    label: "Address",
    logo: ONBOARDING_ADDRESS,
    nestStep: "Next Step: Bank Account",
  },
  {
    label: "Bank Account",
    logo: ONBOARDING_BANK,
    nestStep: "Next Step: Other Details",
  },
  {
    label: "Other Details",
    logo: ONBOARDING_OTHER,
    nestStep: "Next Step: Documents",
  },
  {
    label: "Documents",
    logo: ONBOARDING_DOCUMENT,
    nestStep: "Next Step: Review",
  },
  { label: "Review", logo: ONBOARDING_REVIEW, nestStep: "" },
];

const PLACE_OF_SUPPLY = [
  { label: "India", value: "India" },
  { label: "Out of India", value: "Out of India" },
];

const ADDRESS_TYPE = [
  { value: "REGISTERED ADDRESS", label: "REGISTERED ADDRESS" },
  { value: "CORPORATE OFFICE", label: "CORPORATE OFFICE" },
  { value: "BRANCH OFFICE", label: "BRANCH OFFICE" },
  { value: "HEAD OFFICE", label: "HEAD OFFICE" },
  { value: "OTHER", label: "OTHER" },
];
const STATE_OPTIONS = [
  {
    label: "Andaman And Nicobar Islands",
    value: "Andaman And Nicobar Islands",
  },
  { label: "Andhra Pradesh", value: "Andhra Pradesh" },
  { label: "Arunachal Pradesh", value: "Arunachal Pradesh" },
  { label: "Assam", value: "Assam" },
  { label: "Bihar", value: "Bihar" },
  { label: "Chandigarh", value: "Chandigarh" },
  { label: "Chhattisgarh", value: "Chhattisgarh" },
  { label: "Dadra And Nagar Haveli", value: "Dadra And Nagar Haveli" },
  { label: "Daman And Diu", value: "Daman And Diu" },
  { label: "Delhi", value: "Delhi" },
  { label: "Goa", value: "Goa" },
  { label: "Gujarat", value: "Gujarat" },
  { label: "Haryana", value: "Haryana" },
  { label: "Himachal Pradesh", value: "Himachal Pradesh" },
  { label: "Jammu & Kashmir", value: "Jammu & Kashmir" },
  { label: "Jharkhand", value: "Jharkhand" },
  { label: "Karnataka", value: "Karnataka" },
  { label: "Kerala", value: "Kerala" },
  { label: "Ladakh", value: "Ladakh" },
  { label: "Lakshadweep", value: "Lakshadweep" },
  { label: "Madhya Pradesh", value: "Madhya Pradesh" },
  { label: "Maharashtra", value: "Maharashtra" },
  { label: "Manipur", value: "Manipur" },
  { label: "Meghalaya", value: "Meghalaya" },
  { label: "Mizoram", value: "Mizoram" },
  { label: "Nagaland", value: "Nagaland" },
  { label: "Odisha", value: "Odisha" },
  { label: "Puducherry", value: "Puducherry" },
  { label: "Punjab", value: "Punjab" },
  { label: "Rajasthan", value: "Rajasthan" },
  { label: "Sikkim", value: "Sikkim" },
  { label: "Tamil Nadu", value: "Tamil Nadu" },
  { label: "Telangana", value: "Telangana" },
  { label: "Tripura", value: "Tripura" },
  { label: "Uttar Pradesh", value: "Uttar Pradesh" },
  { label: "Uttarakhand", value: "Uttarakhand" },
  { label: "West Bengal", value: "West Bengal" },
];

export {
  BUSINESS_TYPE_OPTIONS,
  LINE_OF_BUSINESS_OPTIONS,
  ONBOARDING_STEPS,
  PLACE_OF_SUPPLY,
  ADDRESS_TYPE,
  STATE_OPTIONS,
};
