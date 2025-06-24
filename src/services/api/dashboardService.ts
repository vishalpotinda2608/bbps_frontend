import { DASHBOARD_ENDPOINTS } from "../endpoint";
import httpClient from "./httpClient";

const dashboardService = {

  // Get Dashboard service
  getPurchaseOrderCount: async () => {
    const response = await httpClient.get(DASHBOARD_ENDPOINTS.getPurchaseOrderCount);
    return response.data;
  },
};

export default dashboardService;
