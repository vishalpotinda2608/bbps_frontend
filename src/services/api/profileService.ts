import { PROFILE_ENDPOINTS } from "../endpoint";
import httpClient from "./httpClient";

export interface BusinessDetails {
  businessId: string;
  legalBusinessName: string;
  brandName: string;
  businessType: string;
  contactNumber: string;
  lineOfBusiness: string;
  b2BIds: {
    b2bId: string;
    b2bIdType: string;
    defaultB2bId: boolean;
  }[];
}

export interface BusinessIdentifier {
  businessId: string;
  documentId: string;
  documentName: string;
  primaryBusinessIdentifier: boolean;
}

export interface BusinessAddress {
  businessId: string;
  addressType: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  state: string;
  country: string;
  pincode: string;
}

export interface BankAccount {
  businessId: string;
  businessVpa: string;
  accountType: string;
  ifsc: string;
  accountNumber: string;
  beneficiaryName: string;
  defaultAccount: boolean;
}

export interface EditProfile {
  brandName: string;
  addressType: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  state: string;
  country: string;
  pincode: string;
  businessVpa: string;
  accountType: string;
  ifsc: string;
  accountNumber: string;
  beneficiaryName: string;
  alternateContNum: string;
}

const someDelay = async () => {
  return new Promise((resolve) => setTimeout(resolve, 5000));
};

const profileService = {
  editBusinessDetails: async (businessDetails: BusinessDetails) => {
    try {
      // FIXME:
      const response = await httpClient.put(
        PROFILE_ENDPOINTS.editBusinessDetails,
        businessDetails
      );

      //   // return null;
      return response.data;
      //   throw new Error("Some Error");
    } catch (error) {
      if (error.message) {
        console.log(
          "-----------------------------------############################  profile Error"
        );
        // throw new Error(error.message);
        throw error.message;
        // return null
      } else {
        // throw new Error("Unable to Save data in backend");
        throw "Unable to Save data in backend";
      }
    }
    // return;
  },
  editBusinessIdentifier: async (businessIdebtifier: BusinessIdentifier[]) => {
    try {
      const response = await httpClient.put(
        PROFILE_ENDPOINTS.editBusinessIdentifier,
        businessIdebtifier
      );

      // return null;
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
    // return;
  },
  editBusinessAddress: async (businessAddress: BusinessAddress) => {
    try {
      const response = await httpClient.put(
        PROFILE_ENDPOINTS.editBusinessAddress,
        businessAddress
      );

      // return null;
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
    // return;
  },
  editAccountInfo: async (editAccountInfo: BankAccount[]) => {
    try {
      const response = await httpClient.put(
        PROFILE_ENDPOINTS.editBusinessIdentifier,
        editAccountInfo
      );

      // return null;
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
    // return;
  },
  editOtherDetails: async (editOtherDetails) => {
    try {
      //   const response = await httpClient.put(
      //     PROFILE_ENDPOINTS.editBusinessIdentifier,
      //     editAccountInfo
      //   );
      // return null;
      //   return response.data;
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

  editProfile: async (editProfile: EditProfile) => {
    try {
      // const response = await httpClient.put(
      //   PROFILE_ENDPOINTS.editProfile,
      //   editProfile
      // );
      console.log("------------------ editProfilePayload", editProfile);
      // return null;
      //   return response.data;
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

  deactivateProfile: async (b2bId: string) => {
    try {
      // const response = await httpClient.post(PROFILE_ENDPOINTS.deactivateUser, {
      //   b2bId: b2bId,
      // });

      await someDelay()

      console.log("");

      return {
        statusCode: 201,
        status: "TF",
        message:
          "This B2B ID (B2B-ANIL-ENO-SO-250702-128) does not belong to the provided mobile number (7018551505).",
        data: null,
        requestId: "2c270878-f329-4e6c-b5bd-5ca837ee8890",
        success: true,
      };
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

  reactivateProfile: async (b2bId: string) => {
    try {
      // const response = await httpClient.post(PROFILE_ENDPOINTS.reactivateUser, {
      //   b2bId: b2bId,
      // });

      await someDelay()

      console.log("");

      return {
        statusCode: 201,
        status: "TF",
        message: "This B2B ID does not belong to the provided mobile number.",
        data: null,
        requestId: "fcfd8daa-380d-47a9-8362-843d8a805489",
        success: true,
      };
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
};

export default profileService;
