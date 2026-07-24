import { PAYMENT_ENDPOINTS } from "../environments/endpoint";
import httpClient from "../interceptor/httpClient";
import { isMockMode } from "@/mock";

export interface searchInvoice {
  invoiceNumber: string;
}

export interface recordInvoiceData {
  invoiceId: string;
  buyerId: string;
  supplierId: string;
  paymentMethod: string;
  utr?: string;
  paymentDate: string;
  amount: {
    netPaidAmount: number;
    netAdjustmentAmount: number;
    totalAmount: number;
    currency: string;
  };
}

const someDelay = async () => {
  return new Promise((resolve) =>
    setTimeout(resolve, isMockMode ? 200 : 5000),
  );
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
      const response = await httpClient.get(PAYMENT_ENDPOINTS.searchInvoice);
        return response;
     
    } catch (error) {
      if (error.message) {
        throw error.message;
      } else {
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
      const response = await httpClient.get(
        PAYMENT_ENDPOINTS.getInvoiceDetails +
          "?invoiceId=" +
          invoiceNumber +
          "&buyerId=" +
          buyerId
      );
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

  recordPayment: async (recoPyament: recordInvoiceData) => {
    try {
      const response = await httpClient.post(
        PAYMENT_ENDPOINTS.recordPayment,
        recoPyament
      );

      return response.data
     
    } catch (error) {
      if (error.message) {

        throw error.message;
      } else {
        throw "Unable to save payement";
      }
    }
  },

  getInvoiceHistoryDetails: async (invoiceNumber: string, buyerId: string) => {
    try {
      const response = await httpClient.get(
        PAYMENT_ENDPOINTS.getInvoiceHistoryDetails +
          "?invoiceId=" +
          invoiceNumber +
          "&&buyerId=" +
          buyerId
      );

      return response.data;


    } catch (error) {
      if (error.message) {
        throw error.message;
      } else {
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
