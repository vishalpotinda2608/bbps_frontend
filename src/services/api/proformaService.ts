import { INVOICE_ENDPOINTS, PROFILE_ENDPOINTS, PROFORMA_ENDPOINTS } from "../endpoint";
import httpClient from "./httpClient";

export interface ConfirmProformaInvoice {
  invoiceConfirmationP: {
    objectId: string;
    buyerResponse: string;
    buyerRemarks: string;
    statusTransition: Statustransaction;
  };
  b2bIds: B2BID;
}

export interface Statustransaction {
  fromStatus: string;
  toStatus: string;
}
export interface B2BID {
  buyerB2BId: string;
  supplierB2BId: string;
}

const proformaInvoiceService = {
 

  // Pending Invoices
  getPendingInvoices: async (buyerId: string,page: number = 0,
    size: number = 10) => {
    const response = await httpClient.get(
    PROFORMA_ENDPOINTS.getAllPendingInvoices +`buyer1/supplier1/UNPAID?page=${page}&size=${size}`
    );
    return response.data;

  },

  // Get Invoice Details
  getAllProformaInvoices: async (
    buyerId: string,
    page: number = 0,
    size: number = 10
  ) => {
    const response = await httpClient.get(
      PROFORMA_ENDPOINTS.getAllInvoices + `${buyerId}`
    );
    return response.data;
  },

  // confirm Invoice
  confirmInvoice: async (confirmInvoice: ConfirmProformaInvoice) => {
    console.log(confirmInvoice);
    const response = await httpClient.post(
      PROFORMA_ENDPOINTS.confirmInvoice,
      confirmInvoice
    );
    return response.data;
  },

  // Get Invoice Details
  getInvoiceDetails: async (invoiceId: string) => {
    const response = await httpClient.get(
      PROFORMA_ENDPOINTS.invoiceDetails + `${invoiceId}`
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

  searchInvoiceDetails: async (
    buyerId: string,
    invoiceId: string,
    options?: { signal?: AbortSignal }
  ) => {
    const response = await httpClient.get(
      INVOICE_ENDPOINTS.searchInvoice + `${buyerId}?InvoiceNumber=${invoiceId}`,
      options
    );
    return response.data;
  },
};

export default proformaInvoiceService;
