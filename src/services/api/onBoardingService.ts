import httpClient from "./httpClient";

export interface OnBoarding {
  id?: string;
  orderName: string;
  orderDate: string;
  deliveryDate: string;
  supplierName: string;
  supplierCode: string;
}
export interface PanPayload {
  pan: string;
  registeredName: string;
  type: string;
  geoCode: string;
}

const onBoardingService = {
  //PAN verification
  panVerify: async (panPayload: PanPayload) => {
    const response = await httpClient.post(
      "/api/v1/onboard/verify/pan",
      panPayload
    );
    return response.data
    // return {
    //   statusCode: 201,
    //   status: "TI",
    //   message: "IN_PROGRESS",
    //   data: null,
    //   requestId: "req-pqr-456",
    // };
  },

  enquireBusiness: async (requestId: string) => {
    // const response = await httpClient.get(
    //   `/api/enquiry/${requestId}`);

    // return response.data
    return {
      txnId: "txn-20250423-0001",
      status: "TI/TS/TF",
      message: "success",
      data: {
        pan: "ABCDE1234F",
        registeredName: "John Doe",
        type: "SOLO",
        isNew: false,
        isMultiOrgAllowed: true,
        NameOfBusiness: "Doe Enterprises Pvt Ltd",
        lstB2BIds: ["B2B001", "B2B002"],
        isAIConnected: true,
      },
    };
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

  // Update Business Details
  updateBusinessDetails: async (
    id: string,
    purchaseOrder: Partial<OnBoarding>
  ) => {
    const response = await httpClient.put(
      `/business-details/${id}`,
      purchaseOrder
    );
    return response.data;
  },
};

export default onBoardingService;
