import { DASHBOARD_ENDPOINTS } from "../endpoint";
import httpClient from "../../interceptor/httpClient";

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
    // const response = await httpClient.get(
    //   DASHBOARD_ENDPOINTS.getPayoutDetails + buyerId
    // );
    // return response.data;

    return [
      {
        supplierName: "Acme Supplies Ltd.",
        amountPaid: "7500",
        invoiceNumber: "INV-20251001-9988",
        paymentDate: "2025-09-28",
        transactionId: "TXN1234567890",
      },
      {
        supplierName: "Global Traders Inc.",
        amountPaid: "4500",
        invoiceNumber: "INV-20251002-3344",
        paymentDate: "2025-09-29",
        transactionId: "TXN0987654321",
      },
      {
        supplierName: "Bright Horizon Co.",
        amountPaid: "12500",
        invoiceNumber: "INV-20251003-5566",
        paymentDate: "2025-09-30",
        transactionId: "TXN1122334455",
      },
    ];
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
