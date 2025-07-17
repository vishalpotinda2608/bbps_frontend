import { resolve } from "path";
import { PAYMENT_ENDPOINTS } from "../endpoint";
import httpClient from "./httpClient";
import { delay } from "rxjs";

export interface searchInvoice {
  invoiceNumber: string;
}

const someDelay = async () => {
  return new Promise((resolve) => setTimeout(resolve, 5000));
};

const paymentService = {
  getAllDueInvoice: async (pageNumbe: number) => {
    try {
      //   const response = await httpClient.get(PAYMENT_ENDPOINTS.getDueInvoice);
      //   return response;
      console.log("------------------------ getAllInvoice", pageNumbe);
      const num = Math.ceil(Math.random() * 100);
      await someDelay();
      if (num % 2 == 0) {
        return [
          {
            supplierName: "Gopal Industries Ltd",
            invoiceNumber: "001232",
            creationDate: "26-01-2025",
            dueDate: "05-08-2025",
            paymentAmount: "10000",
          },
          {
            supplierName: "Text Pvt. Ltd",
            invoiceNumber: "001265",
            creationDate: "26-01-2025",
            dueDate: "05-08-2025",
            paymentAmount: "80000",
          },
          {
            supplierName: "General Industries Ltd",
            invoiceNumber: "001298",
            creationDate: "26-01-2025",
            dueDate: "05-08-2025",
            paymentAmount: "10000",
          },
          {
            supplierName: "Gopal Industries Ltd",
            invoiceNumber: "001232",
            creationDate: "26-01-2025",
            dueDate: "05-08-2025",
            paymentAmount: "10000",
          },
          {
            supplierName: "Text Pvt. Ltd",
            invoiceNumber: "001265",
            creationDate: "26-01-2025",
            dueDate: "05-08-2025",
            paymentAmount: "80000",
          },
          {
            supplierName: "General Industries Ltd",
            invoiceNumber: "001298",
            creationDate: "26-01-2025",
            dueDate: "05-08-2025",
            paymentAmount: "10000",
          },
          {
            supplierName: "Gopal Industries Ltd",
            invoiceNumber: "001232",
            creationDate: "26-01-2025",
            dueDate: "05-08-2025",
            paymentAmount: "10000",
          },
          {
            supplierName: "Text Pvt. Ltd",
            invoiceNumber: "001265",
            creationDate: "26-01-2025",
            dueDate: "05-08-2025",
            paymentAmount: "80000",
          },
          {
            supplierName: "General Industries Ltd",
            invoiceNumber: "001298",
            creationDate: "26-01-2025",
            dueDate: "05-08-2025",
            paymentAmount: "10000",
          },
          {
            supplierName: "Gopal Industries Ltd",
            invoiceNumber: "" + Math.random(),
            creationDate: "26-01-2025",
            dueDate: "05-08-2025",
            paymentAmount: "10000",
          },
        ];
      } else {
        return [
          {
            supplierName: "some Industries Ltd",
            invoiceNumber: "001239",
            creationDate: "26-01-2025",
            dueDate: "05-08-2025",
            paymentAmount: "10000",
          },
          {
            supplierName: "some other Industries Ltd",
            invoiceNumber: "001250",
            creationDate: "26-01-2025",
            dueDate: "05-08-2025",
            paymentAmount: "10000",
          },
          {
            supplierName: "some another Industries Ltd",
            invoiceNumber: "001260",
            creationDate: "26-01-2025",
            dueDate: "05-08-2025",
            paymentAmount: "10000",
          },
          {
            supplierName: "some Industries Ltd",
            invoiceNumber: "001239",
            creationDate: "26-01-2025",
            dueDate: "05-08-2025",
            paymentAmount: "10000",
          },
          {
            supplierName: "some other Industries Ltd",
            invoiceNumber: "001250",
            creationDate: "26-01-2025",
            dueDate: "05-08-2025",
            paymentAmount: "10000",
          },
          {
            supplierName: "some another Industries Ltd",
            invoiceNumber: "001260",
            creationDate: "26-01-2025",
            dueDate: "05-08-2025",
            paymentAmount: "10000",
          },
          {
            supplierName: "some Industries Ltd",
            invoiceNumber: "001239",
            creationDate: "26-01-2025",
            dueDate: "05-08-2025",
            paymentAmount: "10000",
          },
          {
            supplierName: "some other Industries Ltd",
            invoiceNumber: "001250",
            creationDate: "26-01-2025",
            dueDate: "05-08-2025",
            paymentAmount: "10000",
          },
          {
            supplierName: "some another Industries Ltd",
            invoiceNumber: "001260",
            creationDate: "26-01-2025",
            dueDate: "05-08-2025",
            paymentAmount: "10000",
          },
          {
            supplierName: "some Industries Ltd",
            invoiceNumber: "" + Math.random(),
            creationDate: "26-01-2025",
            dueDate: "05-08-2025",
            paymentAmount: "10000",
          },
        ];
      }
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
        throw "Unable fetch user details";
      }
    }
  },

  searchInvoiceByNumber: async (invoiceNumber: string) => {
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

  getInvoiceHistory: async (pageNumbe: number) => {
    try {
      // const response = await httpClient.get(
      //   PAYMENT_ENDPOINTS.getInvoiceHistory
      // );
      // return response;
      console.log(
        "--------------------------------- getInvoiceHistory",
        pageNumbe
      );
      const num = Math.ceil(Math.random() * 100);
      await someDelay();
      if (num % 2 == 0) {
        return [
          {
            invoiceNumber: "001232",
            totalInvoiceValue: "1000",
            status: "Successful",
            paymentDueDate: "26-01-2025",
          },
          {
            invoiceNumber: "001235",
            totalInvoiceValue: "1000",
            status: "Pending",
            paymentDueDate: "26-01-2025",
          },
          {
            invoiceNumber: "001236",
            totalInvoiceValue: "1000",
            status: "Cancelled",
            paymentDueDate: "26-01-2025",
          },
          {
            invoiceNumber: "001232",
            totalInvoiceValue: "1000",
            status: "Successful",
            paymentDueDate: "26-01-2025",
          },
          {
            invoiceNumber: "001235",
            totalInvoiceValue: "1000",
            status: "Pending",
            paymentDueDate: "26-01-2025",
          },
          {
            invoiceNumber: "001236",
            totalInvoiceValue: "1000",
            status: "Cancelled",
            paymentDueDate: "26-01-2025",
          },
          {
            invoiceNumber: "001232",
            totalInvoiceValue: "1000",
            status: "Successful",
            paymentDueDate: "26-01-2025",
          },
          {
            invoiceNumber: "001235",
            totalInvoiceValue: "1000",
            status: "Pending",
            paymentDueDate: "26-01-2025",
          },
          {
            invoiceNumber: "001236",
            totalInvoiceValue: "1000",
            status: "Cancelled",
            paymentDueDate: "26-01-2025",
          },
          {
            invoiceNumber: "" + Math.random(),
            totalInvoiceValue: "1000",
            status: "Successful",
            paymentDueDate: "26-01-2025",
          },
        ];
      } else {
        return [
          {
            invoiceNumber: "001239",
            totalInvoiceValue: "1000",
            status: "Successful",
            paymentDueDate: "26-01-2025",
          },
          {
            invoiceNumber: "001235",
            totalInvoiceValue: "1000",
            status: "Pending",
            paymentDueDate: "26-01-2025",
          },
          {
            invoiceNumber: "001236",
            totalInvoiceValue: "1000",
            status: "Cancelled",
            paymentDueDate: "26-01-2025",
          },
          {
            invoiceNumber: "001232",
            totalInvoiceValue: "1000",
            status: "Successful",
            paymentDueDate: "26-01-2025",
          },
          {
            invoiceNumber: "001235",
            totalInvoiceValue: "1000",
            status: "Pending",
            paymentDueDate: "26-01-2025",
          },
          {
            invoiceNumber: "001236",
            totalInvoiceValue: "1000",
            status: "Cancelled",
            paymentDueDate: "26-01-2025",
          },
          {
            invoiceNumber: "001232",
            totalInvoiceValue: "1000",
            status: "Successful",
            paymentDueDate: "26-01-2025",
          },
          {
            invoiceNumber: "001235",
            totalInvoiceValue: "1000",
            status: "Pending",
            paymentDueDate: "26-01-2025",
          },
          {
            invoiceNumber: "001236",
            totalInvoiceValue: "1000",
            status: "Cancelled",
            paymentDueDate: "26-01-2025",
          },
          {
            invoiceNumber: "" + Math.random(),
            totalInvoiceValue: "1000",
            status: "Successful",
            paymentDueDate: "26-01-2025",
          },
        ];
      }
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
  searchInvoiceHistory: async (invoiceNumber: string) => {
    try {
      // const response = await httpClient.get(PAYMENT_ENDPOINTS.searchInvoiceHistory);
      //   return response;
      await someDelay();
      return [
        {
          invoiceNumber: "001232",
          totalInvoiceValue: "1000",
          status: "Successful",
          paymentDueDate: "26-01-2025",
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
  getInvoiceDetails: async (invoiceNumber: string) => {
    try {
      // const response = await httpClient.get(PAYMENT_ENDPOINTS.getInvoiceDetails+"/"+invoiceNumber)

      await someDelay()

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

  recordPayment: async () => {
    try {
      // const response = await httpClient.get(PAYMENT_ENDPOINTS.recordPayment)
      return {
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

  getInvoiceHistoryDetails: async (invoiceNumber: string) => {
    try {
      // const response = await httpClient.get(PAYMENT_ENDPOINTS.searchInvoiceHistory + "/" + invoiceNumber)

      await someDelay()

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
};

export default paymentService;
