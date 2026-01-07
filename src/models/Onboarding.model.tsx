export interface B2BId {
  b2bId: string;
  b2bIdType: "PUBLIC" | "PRIVATE";
  defaultB2bId: boolean;
}

export interface BusinessDetails {
  businessId: string;
  legalBusinessName: string;
  brandName: string;
  businessType: "MICRO" | "SMALL" | "MEDIUM" | "LARGE" | string;
  contactNumber: string;
  lineOfBusiness: string;
  b2BIds: B2BId[];
}