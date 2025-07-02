import { DASHBOARD_ENDPOINTS } from "../endpoint";
import httpClient from "./httpClient";

const dashboardService = {

  // Get Dashboard service
  getPurchaseOrderCount: async () => {
    const response = await httpClient.get(DASHBOARD_ENDPOINTS.getPurchaseOrderCount);
    return response.data;
  },

   // Get Dashboard service
  getPaymentDetails: async (buyerId:string) => {
    const response = await httpClient.get(DASHBOARD_ENDPOINTS.getPayoutDetails+buyerId);
    return response.data;
  },

    // Get Dashboard service
  getInvoiceCount: async () => {
    const response = await httpClient.get(DASHBOARD_ENDPOINTS.getInvoiceCount);
    return response.data;
  },

  
};

export default dashboardService;
