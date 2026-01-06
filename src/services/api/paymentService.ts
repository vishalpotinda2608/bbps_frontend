import { resolve } from "path";
import { PAYMENT_ENDPOINTS } from "../endpoint";
import httpClient from "./httpClient";
import { delay } from "rxjs";

export interface searchInvoice {
  invoiceNumber: string;
}

export interface recordInvoiceData {
  invoiceId: string;
  buyerId: string;
  supplierId: string;
  paymentMethod: string;
  utr: string;
  paymentDate: string;
  amount: {
    netPaidAmount: number;
    netAdjustmentAmount: number;
    totalAmount: number;
    currency: string;
  };
}

const someDelay = async () => {
  return new Promise((resolve) => setTimeout(resolve, 5000));
};

const paymentService = {
  getAllDueInvoice: async (
    pageNumber: number,
    buyerId: string,
    paymentBy = "buyer",
    supplierId
  ) => {
    try {
      const urls = {
        buyer:
          PAYMENT_ENDPOINTS.getDueInvoice +
          `?buyerId=${buyerId}&page=${pageNumber}&size=${10}`,
        supplier:
          PAYMENT_ENDPOINTS.getDueInvoice +
          `?buyerId=${buyerId}&supplierId=${supplierId}&page=${pageNumber}&size=${10}`,
      };

      const response = await httpClient.get(urls[paymentBy]);
      return response.data;
    } catch (error) {
      if (error.message) {
        throw error.message;
      } else {
        throw "Unable fetch user details";
      }
    }
  },

  searchInvoiceByNumber: async (invoiceNumber: string, buyerId: string) => {
    try {
      // const response = await httpClient.get(PAYMENT_ENDPOINTS.searchInvoice);
      //   return response;
      await someDelay();
      return [
        {
          supplierName: "Text Pvt. Ltd",
          invoiceNumber: "" + Math.random(),
          creationDate: "26-01-2025",
          dueDate: "05-08-2025",
          paymentAmount: "80000",
        },
      ];
      //   return [];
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
        throw "Unable to Search invoice";
      }
    }
  },

  getInvoiceHistory: async (
    pageNumber: number,
    buyerId: string,
    paymentBy,
    supplierId
  ) => {
    try {
      const urls = {
        buyer:
          PAYMENT_ENDPOINTS.getInvoiceHistory +
          `?buyerId=${buyerId}&page=${pageNumber}&size=${10}`,
        supplier:
          PAYMENT_ENDPOINTS.getInvoiceHistory +
          `?buyerId=${buyerId}&supplierId=${supplierId}&page=${pageNumber}&size=${10}`,
      };
      const response = await httpClient.get(urls[paymentBy]);
      return response.data;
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
        throw "Unable to Search invoice";
      }
    }
  },
  searchInvoiceHistory: async (invoiceNumber: string, buyerId: string) => {
    try {
      // const response = await httpClient.get(PAYMENT_ENDPOINTS.searchInvoiceHistory);
      //   return response;
      await someDelay();
      return [
        {
          invoiceNumber: "001232",
          totalInvoiceAmount: "1000",
          paymentStatus: "Successful",
          paymentDate: "26-01-2025",
        },
      ];
      //   return [];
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
        throw "Unable to Search invoice";
      }
    }
  },
  getInvoiceDetails: async (invoiceNumber: string, buyerId: string) => {
    try {
      console.log(
        "----------------------------------------------------- The api called id " +
          PAYMENT_ENDPOINTS.getInvoiceDetails +
          "?invoiceId=" +
          invoiceNumber +
          "&buyerId=" +
          buyerId
      );

      // const response = await httpClient.get(
      //   PAYMENT_ENDPOINTS.getInvoiceDetails +
      //     "?invoiceId=" +
      //     invoiceNumber +
      //     "&buyerId=" +
      //     buyerId
      // );
      // return response.data;

      return {
        data: {
          supplierName: "Global Tech Supplies Pvt. Ltd.",
          invoiceNumber: "INV-20251015-4567",
          invoiceStatus: "Accepted",
          poNumber: "PO-20251001-3344",
          poDate: "2025-10-01",
          dueDate: "2025-10-25",
          paymentDate: "2025-10-15",
          totalInvoiceAmount: 24000.0,
          paidAmount: 0.0,
        },
      };
      await someDelay();

      return {
        supplierName: "Gopal Industries Ltd",
        totalAmount: "1000.00",
        creationDate: "26-01-2015",
        poStatus: "PO Accepted",
        invoiceNumber: "INV12234",
        poNumber: "PO12234",
        poDate: "05-05-2025",
        dueDate: "05-05-2025",
      };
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
        throw "Unable to Search invoice";
      }
    }
  },

  recordPayment: async (recoPyament: recordInvoiceData) => {
    try {
      // const response = await httpClient.post(
      //   PAYMENT_ENDPOINTS.recordPayment,
      //   recoPyament
      // );
      await someDelay();
      return {
        statusCode: 500,
        status: "TF",
        message:
          "Partial or excess payments are not allowed. Please pay the exact due amount",
        data: null,
        requestId: "TRANSACTIONID89999",
        success: true,
      };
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
        throw "Unable to Search invoice";
      }
    }
  },

  getInvoiceHistoryDetails: async (invoiceNumber: string, buyerId: string) => {
    try {
      // const response = await httpClient.get(
      //   PAYMENT_ENDPOINTS.getInvoiceHistoryDetails +
      //     "?invoiceId=" +
      //     invoiceNumber +
      //     "&&buyerId=" +
      //     buyerId
      // );

      // return response.data;

      return {
        data: {
          supplierName: "Acme Corporation",
          invoiceNumber: "INV-20251005-7788",
          paymentStatus: "Completed",
          transactionId: "TXN9876543210",
          milestoneReferenceID: "MS-20251001-1001",
          invoiceDate: "2025-09-25",
          invoiceStatus: "Paid",
          dueDate: "2025-10-10",
          purchaseOrderId: "PO-20250915-5566",
          poDate: "2025-09-15",
          paymentDate: "2025-10-01",
          totalInvoiceAmount: 15000.0,
          paidAmount: 15000.0,
        },
      };

      await someDelay();

      return {
        supplierName: "Gopal Industries Ltd",
        invoiceNumber: "INV12234",
        paymentStatus: "PO Accepted",
        transactionId: "546875422334545",
        milestoneReferenceNumber: "POS4355VBNHJ76N75",
        invoiceDate: "30-05-2025",
        invoiceStatus: "PO Accepted",
        dueDate: "05-05-2025",
        purchaseOrderId: "34354644784364",
        poDate: "05-05-2025",
        paymentDate: "05-05-2025",
        totalInvoiceAmount: "1000.00",
        paidAmount: "1000.00",
      };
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
        throw "Unable to Search invoice";
      }
    }
  },

  searchInvoiceHistoryByDate: async (searchData: any, buyerId: string) => {
    try {
      const response = await httpClient.get(
        PAYMENT_ENDPOINTS.searchInvoiceHistoryByDate +
          "/" +
          buyerId +
          "?fromDate=" +
          searchData.start +
          "&toDate=" +
          searchData.end
      );
      //   return response;
      // await someDelay();
      return [
        {
          invoiceNumber: "001232",
          totalInvoiceAmount: "1000",
          paymentStatus: "Successful",
          paymentDate: "26-01-2025",
        },
      ];
      //   return [];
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
        throw "Unable to Search invoice";
      }
    }
  },

  searchInvoiceByDate: async (searchData: any, buyerId: string) => {
    try {
      const response = await httpClient.get(
        PAYMENT_ENDPOINTS.searchInvoiceByDate +
          "/" +
          buyerId +
          "?fromDate=" +
          searchData.start +
          "&toDate=" +
          searchData.end
      );
      //   return response;
      // await someDelay();
      return [
        {
          supplierName: "Text Pvt. Ltd",
          invoiceNumber: "" + Math.random(),
          creationDate: "26-01-2025",
          dueDate: "05-08-2025",
          paymentAmount: "80000",
        },
      ];
      //   return [];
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
        throw "Unable to Search invoice";
      }
    }
  },
};

export default paymentService;
