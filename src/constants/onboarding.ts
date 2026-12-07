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

import { Label } from "recharts";
import {
  ONBOARDING_ADDRESS,
  ONBOARDING_BANK,
  ONBOARDING_BUSINESS,
  ONBOARDING_DOCUMENT,
  ONBOARDING_IDENTIFIER,
  ONBOARDING_OTHER,
  ONBOARDING_REVIEW,
} from "./images";

const PAN_TYPES = [
  { value: "Sole Proprietorship", label: "Sole Proprietorship" },
  { value: "Body of Individuals", label: "Body of Individuals" },
  { value: "Association of Persons", label: "Association of Persons" },
  { value: "Hindu Undivided Family", label: "Hindu Undivided Family" },
  { value: "Pvt/Public Limited Company", label: "Pvt/Public Limited Company" },
  {
    value: "Limited Liability Partnership",
    label: "Limited Liability Partnership",
  },
  { value: "Partnership Firm", label: "Partnership Firm" },
  { value: "Trust", label: "Trust" },
  { value: "Government Agency", label: "Government Agency" },
  { value: "Local Authority", label: "Local Authority" },
  {
    value: "Artificial Juridical Person",
    label: "Artificial Juridical Person",
  },
];
const BUSINESS_TYPE_OPTIONS = [
  { value: "MICRO", label: "MICRO" },
  { value: "SMALL", label: "SMALL" },
  { value: "MEDIUM", label: "MEDIUM" },
  { value: "LARGE", label: "LARGE" },
];

const LINE_OF_BUSINESS_OPTIONS = [
  { label: "Electronics", value: "Electronics" },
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
  {
    label: "BUSINESS AS SCHOOL",
    value: "BUSINESS AS SCHOOL",
  },
  {
    label: "COLLEGE",
    value: "COLLEGE",
  },

  {
    label: "HOTEL",
    value: "HOTEL",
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
  { label: "India", value: "03" },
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
    label: "ANDAMAN AND NICOBAR ISLANDS",
    value: "ANDAMAN AND NICOBAR ISLANDS",
  },
  { label: "ANDHRA PRADESH", value: "ANDHRA PRADESH" },
  { label: "ARUNACHAL PRADESH", value: "ARUNACHAL PRADESH" },
  { label: "ASSAM", value: "ASSAM" },
  { label: "BIHAR", value: "BIHAR" },
  { label: "CHANDIGARH", value: "CHANDIGARH" },
  { label: "CHHATTISGARH", value: "CHHATTISGARH" },
  { label: "DADRA AND NAGAR HAVELI", value: "DADRA AND NAGAR HAVELI" },
  { label: "DAMAN AND DIU", value: "DAMAN AND DIU" },
  { label: "DELHI", value: "DELHI" },
  { label: "GOA", value: "GOA" },
  { label: "GUJARAT", value: "GUJARAT" },
  { label: "HARYANA", value: "HARYANA" },
  { label: "HIMACHAL PRADESH", value: "HIMACHAL PRADESH" },
  { label: "JAMMU AND KASHMIR", value: "JAMMU AND KASHMIR" },
  { label: "JHARKHAND", value: "JHARKHAND" },
  { label: "KARNATAKA", value: "KARNATAKA" },
  { label: "KERALA", value: "KERALA" },
  { label: "LADAKH", value: "LADAKH" },
  { label: "LAKSHADWEEP", value: "LAKSHADWEEP" },
  { label: "MADHYA PRADESH", value: "MADHYA PRADESH" },
  { label: "MAHARASHTRA", value: "MAHARASHTRA" },
  { label: "MANIPUR", value: "MANIPUR" },
  { label: "MEGHALAYA", value: "MEGHALAYA" },
  { label: "MIZORAM", value: "MIZORAM" },
  { label: "NAGALAND", value: "NAGALAND" },
  { label: "ODISHA", value: "ODISHA" },
  { label: "PUDUCHERRY", value: "PUDUCHERRY" },
  { label: "PUNJAB", value: "PUNJAB" },
  { label: "RAJASTHAN", value: "RAJASTHAN" },
  { label: "SIKKIM", value: "SIKKIM" },
  { label: "TAMIL NADU", value: "TAMIL NADU" },
  { label: "TELANGANA", value: "TELANGANA" },
  { label: "TRIPURA", value: "TRIPURA" },
  { label: "UTTAR PRADESH", value: "UTTAR PRADESH" },
  { label: "UTTARAKHAND", value: "UTTARAKHAND" },
  { label: "WEST BENGAL", value: "WEST BENGAL" },
];

export {
  BUSINESS_TYPE_OPTIONS,
  LINE_OF_BUSINESS_OPTIONS,
  ONBOARDING_STEPS,
  PLACE_OF_SUPPLY,
  ADDRESS_TYPE,
  STATE_OPTIONS,
  PAN_TYPES,
};
