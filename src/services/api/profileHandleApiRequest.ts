import profileService from "./profileService";

const profileHandleApiRequest = (stage, payload) => {
  if (stage == "businessDetails") {
    return profileService.editBusinessDetails({
      businessId: payload.businessId,
      legalBusinessName: payload.legalBusinessName,
      brandName: payload.brandName,
      businessType: payload.businessType,
      contactNumber: payload.contactNumber,
      lineOfBusiness: payload.lineOfBusiness,
      b2BIds: payload.b2bId.map((valu) => ({
        b2bId: valu.b2bId,
        b2bIdType: valu.type,
        defaultB2bId: valu.default,
      })),
    });
  } else if (stage == "businessIdentifier") {
    return profileService.editBusinessIdentifier([
      {
        businessId: payload.businessId,
        documentId: payload.priDocumentId,
        documentName: payload.priDocumentType,
        primaryBusinessIdentifier: true,
      },
      {
        businessId: payload.businessId,
        documentId: payload.othDocumentId,
        documentName: payload.othDocumentType,
        primaryBusinessIdentifier: false,
      },
    ]);
  } else if (stage == "address") {
    return profileService.editBusinessAddress({
      businessId: payload.businessId,
      addressType: payload.addressType,
      addressLine1: payload.addressLine1,
      addressLine2: payload.addressLine2,
      city: payload.city,
      state: payload.state,
      country: payload.country,
      pincode: payload.pincode,
    });
  } else if (stage == "bankAccountDetails") {
    return profileService.editAccountInfo([
      {
        businessId: payload.businessId,
        businessVpa: payload.businessVpa,
        accountType: payload.typeOfAccount,
        ifsc: payload.ifsc,
        accountNumber: payload.accountNumber,
        beneficiaryName: payload.beneficiaryName,
        defaultAccount: true,
      },
    ]);
  } else if (stage == "otherDetails") {
  }
};

export default profileHandleApiRequest
