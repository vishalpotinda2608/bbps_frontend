import httpClient from "../interceptor/httpClient";
import {  ONBOARDING_END_POINTS } from "../environments/endpoint";
import { BusinessDetails } from "@/models/Onboarding.model";
import { isMockMode } from "@/mock";

export interface OnBoarding {
  id?: string;
  orderName: string;
  orderDate: string;
  deliveryDate: string;
  supplierName: string;
  supplierCode: string;
}

export enum Stage {
  STAGE_NEW = "STAGE_NEW",
  STAGE_PAN = "STAGE_PAN",
  STAGE_BUSINESS_DETAILS = "STAGE_BUSINESS_DETAILS",
  STAGE_BUSINESS_IDENTIFIER = "STAGE_BUSINESS_IDENTIFIER",
  STAGE_BUSINESS_ADDRESS = "STAGE_BUSINESS_ADDRESS",
  STAGE_BANK_ACCOUNT = "STAGE_BANK_ACCOUNT",
  STAGE_OTHER_DETAILS = "STAGE_OTHER_DETAILS",
  STAGE_DOCUMENTS = "STAGE_DOCUMENTS",
  REVIEW_DOCUMENTS = "REVIEW_DOCUMENTS",
  COMPLETED = "COMPLETED",
}
export interface PanPayload {
  pan: string;
  registeredName: string;
  type: string;
  // geoCode: string;
  // mobileNumber: string;
}

export interface CustIdPayload {
  mobileNumber: string;
  customB2BId: string;
  // geoCode: string;
}

export interface BusiDetapayload {
  legalBusinessName: string;
  brandName: string;
  contactNumber: string;
  businessType: string;
  lineOfBusiness: string;
  b2BIds: {
    b2bId: string;
    b2bIdType: string;
    defaultB2bId: boolean;
  }[];
  // geoCode: string;
}

export interface BusIdentifier {
  businessId: string;
  documentId: string;
  documentName: string;
  primaryBusinessIdentifier: boolean;
  registeredName: string;
}

export interface AddressDetails {
  businessId: string;
  addressType: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  state: string;
  country: string;
  pincode: string;
}

export interface BankDetails {
  businessId: string;
  businessVpa: string;
  accountType: string;
  ifsc: string;
  accountNumber: string;
  beneficiaryName: string;
  defaultAccount: boolean;
}

export interface otheDetails {
  businessId: string;
  countryCode: string;
  alternateContact: string;
  alternateEmail: string;
  cin: string;
  din: string;
}

export interface VerifyCustomId {
  b2bId: string;
  // geoCode: string;
}

export interface DocumentsPayload {
  documentInfoReqList: {
    documentType: string;
    documentFile: string;
  }[];
}

export interface NewDocumentPayload {
  file: File;
  metadata: {
    businessId: string;
    documentType: string;
    primaryIdentifier: boolean;
  };
}

export interface ReviewDetailsPayload {
  mobileNumber: string;
  deviceId: string;
  appName: string;
  respoType: string;
  contactDetails: [
    {
      contactType: string;
      countryCode: string;
      phoneNumber: string;
      email: string;
      primaryContact: boolean;
    }
  ];
}


const someDelay = async () => {
  return new Promise((resolve) =>
    setTimeout(resolve, isMockMode ? 200 : 5000),
  );
};

const onBoardingService = {
  // Check User
  checkUser: async () => {
    await someDelay();
    const response = await httpClient.get(ONBOARDING_END_POINTS.checkUser);
    return response.data;
  },

  equiryStatus: async (requestId: string) => {
    const response = await httpClient.get(
      `${ONBOARDING_END_POINTS.enquiryStatus}/${requestId}`
    );
    return response.data;
  },

  //PAN verification
  panVerify: async (panPayload: PanPayload) => {
    console.log(panPayload);
    const response = await httpClient.post(
      ONBOARDING_END_POINTS.verifyPan,
      panPayload
    );
    return response.data;
  },

  newPanVerify: async (panPayload: PanPayload) => {
    const response = await httpClient.post(
      "https://<domain-name>/v1/onboard/verify/pan",
      panPayload
    );
    return response;
 
  },

  // FIXME:
  // generateB2bId: async (): Promise<AxiosResponse<any, any>> => {
  generateB2bId: async () => {
    return new Promise((resolve, reject) => {
      const response = httpClient.get(ONBOARDING_END_POINTS.generateB2bId);

      resolve(response);
    });

   
  },

  enquireBusiness: async (requestId: string) => {
    // FIXME:
    const response = await httpClient.get(`/api/enquiry/${requestId}`);

    // FIXME:
    return response.data;
    return {
      txnId: "txn-20250423-0001",
      status: "TI/TS/TF",
      message: "success",
      data: {
        legalBusinessName: "John Enterprises",
        brandName: "JohnTech",
        contactNumber: "9123456780",
        businessType: "Sole Proprietorship",
        lineOfBusiness: "Electronics",
        b2bId: "B2B12345",
        isNew: false,
        isMultiOrgAllowed: true,
        NameOfBusiness: "Doe Enterprises Pvt Ltd",
        lstB2BIds: ["B2B001", "B2B002"],
        isAIConnected: true,
      },
    };
  },

  getBusinessIdentifier: async () => {
    //  Request backEnd for data
    // const response = await httpClient.get()
    // return null;

    return {
      pridocumentType: "TAN",
      pridocumentId: "something",
      prinameOnDocument: "someName",
      documentType: "FASSI",
      documentId: "someId",
      nameOnDocument: "againName",
    };
  },

  generateCustomId: async (custIdPayload: CustIdPayload) => {
    const response = await httpClient.post(
      "/api/v1/onboard/custom-b2bid",
      custIdPayload
    );
    return response;
    console.log(custIdPayload);
  },

  getBusinessAddress: async () => {
    //  Request backEnd for data

    // return null;

    return {
      addressType: "",
      addressLine1: "",
      addressLine2: "",
      city: "",
      state: "",
      country: "India",
      pincode: "",
    };
  },

  getAccoDetails: async () => {
    //  Request backEnd for data

    // return null;

    return {
      busVpa: "",
      ifsc: "",
      accNumber: "",
      beneficiary: "",
    };
  },

  getOtherDetails: async () => {
    //  Request backEnd for data

    // return null;

    return {
      contactNumber: "",
      primaryEmail: "",
      cin: "",
      din: "",
    };
  },

  getReviewDetails: async () => {
    try {
      const response = await httpClient.get(
        ONBOARDING_END_POINTS.fetchUserData
      );
      return response.data;
    } catch (error) {
      if (error.message) {
        console.log(
          "-----------------------------------############################  "
        );
        throw error.message;
        // return null
      } else {
        throw "Unable to Save data in backend";
      }
    }
  },

  getCuurentProgress: async (reviewDetailsPayload: ReviewDetailsPayload) => {
    try {
      const response = await httpClient.get(
        ONBOARDING_END_POINTS.fetchUserData
      );
      return response;

      return response;
    } catch (error) {
      if (error.message) {
        console.log(
          "-----------------------------------############################  "
        );
        throw error.message;
        // return null
      } else {
        throw "Unable to Save data in backend";
      }
    }
  },

  verifyCustomId: async (verifyCustomIdPayload: VerifyCustomId) => {
    const response = await httpClient.post(
      ONBOARDING_END_POINTS.verifyB2bId,
      verifyCustomIdPayload
    );

    return response.data;
  },

  addBusinessDetails: async (busiDetapayload: BusiDetapayload) => {
    try {
      const response = await httpClient.post(
        ONBOARDING_END_POINTS.addNewBusinessDetails,
        busiDetapayload
      );

      // return null;
      return response;
    } catch (error) {
      if (error.message) {
        console.log(
          "-----------------------------------############################  "
        );
        throw error.message;
        // return null
      } else {
        throw "Unable to Save data in backend";
      }
    }
  },

  addBusinessIdentifier: async (busIdentifier: BusIdentifier[]) => {
    try {
      const response = await httpClient.post(
        ONBOARDING_END_POINTS.addBusinessIdentifier,
        busIdentifier
      );

      // return null;
      return response;
    } catch (error) {
      if (error.message) {
        console.log(
          "-----------------------------------############################  "
        );
        throw error.message;
        // return null
      } else {
        throw "Unable to Save data in backend";
      }
    }
  },

  addAddressDetails: async (addressDetails: AddressDetails) => {
    try {
      const response = await httpClient.post(
        ONBOARDING_END_POINTS.addBusinessAddress,
        addressDetails
      );
      // return null;

      return response;
    } catch (error) {
      if (error.message) {
        console.log(
          "-----------------------------------############################  "
        );
        throw error.message;
        // return null
      } else {
        throw "Unable to Save data in backend";
      }
    }
  },

  addBankDetails: async (bankDetails: BankDetails[]) => {
    try {
      const response = await httpClient.post(
        ONBOARDING_END_POINTS.addAccountInfo,
        bankDetails
      );

      // return null;

      return response;
    } catch (error) {
      console.log(error);
      if (error.message) {
        console.log(
          "-----------------------------------############################  "
        );
        throw error.message;
        // return null
      } else {
        throw "Unable to Save data in backend";
      }
    }
  },

  addOtherDetails: async (otheDetails: otheDetails) => {
    try {
      const response = await httpClient.post(
        ONBOARDING_END_POINTS.saveOtherDeatils,
        otheDetails
      );

      // return null;

      return response;
    } catch (error) {
      console.log(error);
      if (error.message) {
        console.log(
          "-----------------------------------############################  "
        );
        throw error.message;
        // return null
      } else {
        throw "Unable to Save data in backend";
      }
    }
  },

  addDocuments: async (documentsPayload: FormData) => {
    try {
      console.log(
        "-------------------------------------------docList ",
        documentsPayload
      );
      const response = await httpClient.post(
        ONBOARDING_END_POINTS.uploadDocuments,
        documentsPayload,
        {
          headers: {
            // ✅ You can include custom headers here (e.g., auth)
            // ✅ DO NOT set 'Content-Type'
            // Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      return response.data;
      // return null;
    } catch (error) {
      if (error.message) {
        console.log(
          "-----------------------------------############################  "
        );
        throw error.message;
        // return null
      } else {
        throw "Unable to Save data in backend";
      }
    }
  },

  SubmitReviewDetails: async () => {
    try {
      const response = await httpClient.post(
        ONBOARDING_END_POINTS.registerEntity
      );
      return response.data;

      // return {
      //   requestId: "",
      // };
    } catch (error) {
      if (error.message) {
        console.log(
          "-----------------------------------############################"
        );
        throw error.message;
        // return null
      } else {
        throw "Unable to Save data in backend";
      }
    }
  },

  // Get Business Details
  getBusinessDetails: async () => {
    const response = await httpClient.get("/business-details");
    return response.data;
  },

  // Create Business Details
  createBusinessDetails: async (purchaseOrder: OnBoarding) => {
    const response = await httpClient.post("/business-details", purchaseOrder);
    return response.data;
  },

  downloadDocuments: async (documentId: string) => {
    const resp = await httpClient.get(
      ONBOARDING_END_POINTS.downloadDocument + "/" + documentId
    );

    return resp.data;
  },

  /*****************UPDATE_Onboarding*****************/
  updateBusinessDetails: async (business:BusinessDetails) => {
    try {
      const resp = await httpClient.put(
        ONBOARDING_END_POINTS.editBusinessDetails,
        business
      );
      return resp.data;
    } catch (error) {
      if (error.message) {
        throw error.message;
      } else {
        throw "Unable to update Business Details";
      }
    }
  },

  updateBusinessIdentifer: async (business) => {
    try {
      const resp = await httpClient.put(
        ONBOARDING_END_POINTS.editBusinessIdentifier,
        business
      );
      return resp.data;
    } catch (error) {
      if (error.message) {
        throw error.message;
      } else {
        throw "Unable to update Business Identifier";
      }
    }
  },

   updateAddress: async (address) => {
    try {
      console.log(address)
      const resp = await httpClient.put(
        ONBOARDING_END_POINTS.editBusinessAddress,
        address
      );
      return resp.data;
    } catch (error) {
      if (error.message) {
        throw error.message;
      } else {
        throw "Unable to update Business Identifier";
      }
    }
  },

    updateBankAccount: async (address) => {
    try {
      console.log(address)
      const resp = await httpClient.put(
        ONBOARDING_END_POINTS.editAccountInfo,
        address
      );
      return resp.data;
    } catch (error) {
      if (error.message) {
        throw error.message;
      } else {
        throw "Unable to update Business Identifier";
      }
    }
  },
   updateOtherDetails: async (address) => {
    try {
      console.log(address)
      const resp = await httpClient.post(
        ONBOARDING_END_POINTS.editOtherDetails,
        address
      );
      return resp.data;
    } catch (error) {
      if (error.message) {
        throw error.message;
      } else {
        throw "Unable to update Business Identifier";
      }
    }
  },

};

export default onBoardingService;
