import { DASHBOARD_ENDPOINTS } from "../environments/endpoint";
import httpClient from "../interceptor/httpClient";

const dashboardService = {
  // Get PI count
  getPurchaseOrderCount: async () => {
    // const response = await httpClient.get(
    //   DASHBOARD_ENDPOINTS.getPurchaseOrderCount
    // );
    // return response.data;
  },

  // Get Payment Count
  getPaymentDetails: async (buyerId: string) => {
    const response = await httpClient.get(
      DASHBOARD_ENDPOINTS.getPayoutDetails + buyerId
    );
    return response.data;
  },

  // Get Invoice Count
  getInvoiceCount: async () => {
    // const response = await httpClient.get(DASHBOARD_ENDPOINTS.getInvoiceCount);
    // return response.data;
  },
  // Get Proforma Invoice Count
  getProformaInvoiceCount: async () => {
    // const response = await httpClient.get(
    //   DASHBOARD_ENDPOINTS.getProformaInvoiceCount
    // );
    // return response.data;
  },
};

export default dashboardService;
