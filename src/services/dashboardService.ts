import { DASHBOARD_ENDPOINTS } from "../environments/endpoint";
import httpClient from "../interceptor/httpClient";

const dashboardService = {
  getPurchaseOrderCount: async () => {
    const response = await httpClient.get(
      DASHBOARD_ENDPOINTS.getPurchaseOrderCount,
    );
    return response.data;
  },

  getPaymentDetails: async (buyerId: string) => {
    const response = await httpClient.get(
      DASHBOARD_ENDPOINTS.getPayoutDetails + buyerId,
    );
    return response.data;
  },

  getInvoiceCount: async () => {
    const response = await httpClient.get(DASHBOARD_ENDPOINTS.getInvoiceCount);
    return response.data;
  },

  getProformaInvoiceCount: async () => {
    const response = await httpClient.get(
      DASHBOARD_ENDPOINTS.getProformaInvoiceCount,
    );
    return response.data;
  },
};

export default dashboardService;
