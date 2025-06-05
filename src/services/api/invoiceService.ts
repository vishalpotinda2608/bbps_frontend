import { INVOICE_ENDPOINTS } from "../endpoint";
import httpClient from "./httpClient";

export interface ConfirmInvoice {
  invoiceConfirmation: string;
  objectId: string;
  buyerResponse: string;
  buyerRemarks: string;
  b2bIds: B2BID;
}

export interface B2BID {
  buyerB2BId: string;
  supplierB2BId: string;
}

const invoiceService = {
  // confirm Invoice
  confirmInvoice: async (confirmInvoice: ConfirmInvoice) => {
    const response = await httpClient.post(
      INVOICE_ENDPOINTS.confirmInvoice,
      confirmInvoice
    );
    return response.data;
  },

  // Get Invoice Details
  getInvoiceDetails: async (invoiceId: string) => {
    const response = await httpClient.get(
      INVOICE_ENDPOINTS.invoiceDetails + `${invoiceId}`
    );
    return response.data;
  },

  // Get Invoice Details
  getAllInvoices: async (buyerId: string) => {
    const response = await httpClient.get(
      INVOICE_ENDPOINTS.getAllInvoices + `${buyerId}`
    );
    return response.data;
  },

  // Get Due Invoices
  getDueInvoices: async (buyerId: string) => {
    const response = await httpClient.get(
      INVOICE_ENDPOINTS.getAllDueInvoces + `${buyerId}`
    );
    return response.data;
  },

  // Get Due Invoices
  getInvoicesByPaymentStatus: async (
    buyerId: string,
    invoiceId: string,
    status: string
  ) => {
    const response = await httpClient.get(
      INVOICE_ENDPOINTS.getInvoiceByPaymentStatus +
        `${buyerId}/${invoiceId}/${status}`
    );
    return response.data;
  },
};

export default invoiceService;
