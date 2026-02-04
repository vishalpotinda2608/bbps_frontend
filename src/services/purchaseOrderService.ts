import { url } from "inspector";
import { PURCHASE_ORDER_ENDPOINTS } from "../environments/endpoint";
import httpClient from "../interceptor/httpClient";
import fetchClient from "@/interceptor/fetchClient";

export interface PurchaseOrder {
  id?: string;
  orderName: string;
  orderDate: string;
  deliveryDate: string;
  supplierName: string;
  supplierCode: string;
  // Add other fields as needed
}

export interface PurchaseOrderCancel {
  buyerPONumber: string;
  buyerAction: string;
  buyerRemarks: string;
  buyerB2BId: string;
  supplierB2BId: string;
}

const purchaseOrderService = {
  // Create new purchase order
  createPurchaseOrder: async (purchaseOrder: any) => {
    const response = await httpClient.post(
      PURCHASE_ORDER_ENDPOINTS.createPurchaseOrder,
      purchaseOrder
    );
    return response.data;
  },

  // Update purchase order
  updatePurchaseOrder: async (purchaseOrder: Partial<PurchaseOrder>) => {
    const response = await httpClient.post(
      PURCHASE_ORDER_ENDPOINTS.updatePurchaseOrder,
      purchaseOrder
    );
    return response.data;
  },

  // cancel purchase order
  cancelPurchaseOrder: async (cancelPo: PurchaseOrderCancel) => {
    const response = await httpClient.post(
      PURCHASE_ORDER_ENDPOINTS.cancelPurchaseOrder,
      cancelPo
    );
    return response.data;
  },

  // Confirm Purchase Order
  confirmPurchaseOrder: async (purchaseOrder: any) => {
    const response = await httpClient.post(
      PURCHASE_ORDER_ENDPOINTS.confirmPurchaseOrder,
      purchaseOrder
    );
    return response.data;
  },

  // Get Active Purchase Order
  getActivePurchaseOrder: async (
    page = 0,
    size = 10,
    poBy = "buyer",
    supplierId
  ) => {
    const urls = {
      buyer:
        PURCHASE_ORDER_ENDPOINTS.getActivePurchaseOrder +
        `?status=ACTIVE&page=${page}&size=${size}`,
      supplier:
        PURCHASE_ORDER_ENDPOINTS.getActivePurchaseOrder +
        `?status=ACTIVE&supplierId=${supplierId}&page=${page}&size=${size}`,
    };
    const response = await httpClient.get(urls[poBy]);
    return response.data;
    // return {
    //   statusCode: 200,
    //   status: "TS",
    //   message: "SUCCESS",
    //   data: {
    //     responseList: [
    //       {
    //         buyerPONumber: "PO-2024-101",
    //         orderDate: "2025-05-28",
    //         deliveryDate: null,
    //         status: "ACTIVE",
    //         totalPOValue: 1209,
    //         buyerId: "ID154181560360600360010000000010",
    //         supplierId: "ID20241203T194942308",
    //       },
    //       {
    //         buyerPONumber: "PO-2024-102",
    //         orderDate: "2025-05-28",
    //         deliveryDate: null,
    //         status: "ACTIVE",
    //         totalPOValue: 1000,
    //         buyerId: "ID154181560360600360010000000010",
    //         supplierId: "ID20241203T194942308",
    //       },
    //     ],
    //     pageNumber: 0,
    //     pageSize: 10,
    //     totalElements: 1,
    //     totalPages: 1,
    //     last: true,
    //     first: true,
    //     empty: false,
    //   },
    //   requestId: "",
    //   success: true,
    // };
  },

  // Get Active Purchase Order
  getAllPurchaseOrder: async (supplierId, page = 0, size = 10,poBy="buyer") => {

     const urls = {
      buyer:
        PURCHASE_ORDER_ENDPOINTS.getActivePurchaseOrder +
        `?page=${page}&size=${size}`,
      supplier:
        PURCHASE_ORDER_ENDPOINTS.getActivePurchaseOrder +
        `?supplierId=${supplierId}&page=${page}&size=${size}`,
    };


    const response = await httpClient.get(
      urls[poBy]
    );
    return response.data;

    // return {
    //   statusCode: 200,
    //   status: "TS",
    //   message: "SUCCESS",
    //   data: {
    //     responseList: [
    //       {
    //         buyerPONumber: "PO-2024-101",
    //         orderDate: "2025-05-28",
    //         deliveryDate: null,
    //         status: "PO Accepted",
    //         totalPOValue: 1209,
    //         buyerId: "ID154181560360600360010000000010",
    //         supplierId: "ID20241203T194942308",
    //       },
    //       {
    //         buyerPONumber: "PO-2024-102",
    //         orderDate: "2025-05-28",
    //         deliveryDate: null,
    //         status: "Under Review",
    //         totalPOValue: 1000,
    //         buyerId: "ID154181560360600360010000000010",
    //         supplierId: "ID20241203T194942308",
    //       },
    //     ],
    //     pageNumber: 0,
    //     pageSize: 10,
    //     totalElements: 1,
    //     totalPages: 1,
    //     last: true,
    //     first: true,
    //     empty: false,
    //   },
    //   requestId: "",
    //   success: true,
    // };
  },

  // Get Purchase Order by POID
  getPurchaseOrderByPONumber: async (poID) => {
    const response = await httpClient.get(
      PURCHASE_ORDER_ENDPOINTS.getPurchaseOrderDetails + `/${poID}/detail`
    );
    return response.data;

    // return {
    //   statusCode: 200,
    //   status: "TS",
    //   message: "SUCCESS",
    //   data: {
    //     buyerPoNumber: "vishal2608",
    //     txnId: "TNFWRPbrnBAaWMKuMZ40aygOB80rhu7XKBa",
    //     buyerId: "ID154181560360600360010000000010",
    //     supplierId: "ID20241203T194942308",
    //     orderDate: "2025-05-28",
    //     deliveryDate: "2025-05-28",
    //     subject: "Purchase Order for Electronics",
    //     status: "CREATION_FAILED",
    //     purchaseOrder: {
    //       objectId: "POICgYGxj6LMX6DXS7K9QEn7gYxABWhTKLS",
    //       buyerPONumber: "vishal2608",
    //       ts: "2025-06-06T11:47:50+05:30",
    //       orderDate: "2025-05-28",
    //       deliveryDate: "2025-05-28",
    //       subject: "Purchase Order for Electronics",
    //       objectVersion: {
    //         currentVersion: 1,
    //         newVersion: 1,
    //       },
    //       poStatusTransition: {
    //         currentStatus: "CREATED",
    //         newStatus: "SENT TO SUPPLIER",
    //       },
    //       supplierDetails: {
    //         b2bId: "ID20241203T194942308",
    //         legalName: "Anil Travels Pvt Ltd",
    //         gstin: null,
    //         tradeName: null,
    //         stateCode: null,
    //         address: null,
    //         ContactNumber: null,
    //         email: null,
    //       },
    //       buyerDetails: {
    //         b2bId: "ID154181560360600360010000000010",
    //         tradeName: "Dilli Travels Pvt Ltd",
    //         gstin: null,
    //         legalName: null,
    //         stateCode: null,
    //         placeOfSupply: "India",
    //         address: {
    //           type: "REGISTERED ADDRESS",
    //           addressLine1: "123 MG Road",
    //           city: "Bengaluru",
    //           state: "KARNATAKA",
    //           country: "INDIA",
    //           pincode: "560001",
    //           addressLine2: "Near Metro Station",
    //         },
    //         addressType: "REGISTERED ADDRESS",
    //         ContactNumber: "9880809099",
    //         email: "vpotind@gmail.com",
    //       },
    //       itemLists: [
    //         {
    //           serialno: "1",
    //           isService: "YES",
    //           quantity: 10.0,
    //           unitPrice: 100.5,
    //           totalAmt: 1005.0,
    //           totalItemValue: 1005.0,
    //           itemCode: "09850845",
    //           productDescription: "Pruduct Descript",
    //           hsnCode: "HSN40985",
    //           barCode: "1109585094805",
    //           freeQuantity: 32,
    //           unit: "Gram",
    //           assessmentAmount: null,
    //           gstRate: null,
    //           orderLineReference: "lfjglj49085",
    //           originCountry: null,
    //           productSerialNumber: "409850GD",
    //           itemValueDetails: [
    //             {
    //               type: "DISCOUNT",
    //               value: 5,
    //             },
    //             {
    //               type: "PRETAXVAL",
    //               value: 10,
    //             },
    //             {
    //               type: "CGSTAMT",
    //               value: 10,
    //             },
    //             {
    //               type: "SGSTAMT",
    //               value: 10,
    //             },
    //             {
    //               type: "UGSTAMT",
    //               value: 10,
    //             },
    //             {
    //               type: "IGSTAMT",
    //               value: 10,
    //             },
    //             {
    //               type: "CESAMT",
    //               value: 10,
    //             },
    //             {
    //               type: "CESNONADVLAMT",
    //               value: 10,
    //             },
    //             {
    //               type: "STATECESAMT",
    //               value: 10,
    //             },
    //             {
    //               type: "STATECESNONADVLAMT",
    //               value: 10,
    //             },
    //           ],
    //           rates: null,
    //           batchDetails: {
    //             batchNumber: "BATCH4985798",
    //             expiryDate: "2025-08-09",
    //             batchWarrantyDate: "2025-08-09",
    //           },
    //           attributeDetails: null,
    //           otherTaxes: [
    //             {
    //               name: "OTHER",
    //               rate: "0.5",
    //               amount: "1034",
    //             },
    //           ],
    //         },
    //         {
    //           serialno: "2",
    //           isService: "NO",
    //           quantity: 10.0,
    //           unitPrice: 100.5,
    //           totalAmt: 1005.0,
    //           totalItemValue: 1005.0,
    //           itemCode: "09850845",
    //           productDescription: "Pruduct Descript",
    //           hsnCode: "HSN40985",
    //           barCode: "1109585094805",
    //           freeQuantity: 32,
    //           unit: "Gram",
    //           assessmentAmount: null,
    //           gstRate: null,
    //           orderLineReference: "lfjglj49085",
    //           originCountry: null,
    //           productSerialNumber: "409850GD",
    //           itemValueDetails: [
    //             {
    //               type: "DISCOUNT",
    //               value: 5,
    //             },
    //             {
    //               type: "PRETAXVAL",
    //               value: 10,
    //             },
    //             {
    //               type: "CGSTAMT",
    //               value: 10,
    //             },
    //             {
    //               type: "SGSTAMT",
    //               value: 10,
    //             },
    //             {
    //               type: "UGSTAMT",
    //               value: 10,
    //             },
    //             {
    //               type: "IGSTAMT",
    //               value: 10,
    //             },
    //             {
    //               type: "CESAMT",
    //               value: 10,
    //             },
    //             {
    //               type: "CESNONADVLAMT",
    //               value: 10,
    //             },
    //             {
    //               type: "STATECESAMT",
    //               value: 10,
    //             },
    //             {
    //               type: "STATECESNONADVLAMT",
    //               value: 10,
    //             },
    //           ],
    //           rates: null,
    //           batchDetails: {
    //             batchNumber: "BATCH4985798",
    //             expiryDate: "2025-08-09",
    //             batchWarrantyDate: "2025-08-09",
    //           },
    //           attributeDetails: null,
    //           otherTaxes: [
    //             {
    //               name: "OTHER",
    //               rate: "0.5",
    //               amount: "1034",
    //             },
    //           ],
    //         },
    //       ],
    //       poValueDetails: {
    //         totalPOValue: 4045.1,
    //         otherValues: null,
    //       },
    //       addressDetails: [
    //         {
    //           addressType: "REGISTERED ADDRESS",
    //           address: {
    //             type: "REGISTERED ADDRESS",
    //             addressLine1: "Thane",
    //             addressLine2: "THANE",
    //             city: "Thane",
    //             state: "Tripura",
    //             country: "India",
    //             pincode: "401403",
    //           },
    //         },
    //       ],
    //       poInfos: [
    //         {
    //           detailType: "Term Description details",
    //           detailValue: "Tax Description details",
    //         },
    //       ],
    //       contractReferenceDetails: [
    //         {
    //           receiptAdviceNo: "429308493",
    //           receiptAdviceDate: "2025-06-22",
    //           batchReferenceNo: "40239748093",
    //           contractReferenceNo: "3o482394",
    //           extraReferenceNo: "493240932",
    //           projectReferenceNo: "4230984093",
    //         },
    //       ],
    //       additionalDocumentDetails: null,
    //       paymentMilestones: [
    //         {
    //           milestoneDate: "2025-02-09",
    //           dueAmount: "1000",
    //         },
    //       ],
    //       shippingTermsDetails: {
    //         terms: "Term",
    //         bearingParty: "party",
    //         charges: "23489",
    //       },
    //     },
    //   },
    //   requestId: "",
    //   success: true,
    // };
  },

  //Search PO by PONumber
 search: async (
  PONumber: string,
  options?: { signal?: AbortSignal }
) => {
  const response = await httpClient.get(
    PURCHASE_ORDER_ENDPOINTS.search + PONumber,
    {
      signal: options?.signal, // ✅ REQUIRED
    }
  );
  return response.data;
},

};

export default purchaseOrderService;
