import { PURCHASE_ORDER_ENDPOINTS } from "../endpoint";
import httpClient from "./httpClient";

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
  geoCode: string;
  buyerPONumber: string;
  buyerAction: string;
  buyerRemarks: string;
}

const purchaseOrderService = {
  // Get PO by status and sellerId
  getPOByStatusAndSellerId: async (
    status: string,
    sellerId: string,
    page: number,
    size: number
  ) => {
    const params = `?status=${status}&sellerId=${sellerId}&page=${page}&size=${size}`;
    const response = await httpClient.get(
      PURCHASE_ORDER_ENDPOINTS.getPOByStatusAndSellerId + params
    );
    return response.data;
  },

  // Get PO details by Number
  getPODetailsByPONumber: async (poNumber: string) => {
    const response = await httpClient.get(
      PURCHASE_ORDER_ENDPOINTS.getPODetailsByPONumber + `?poOrder=${poNumber}`
    );
    return response.data;
  },

  // Create new purchase order
  createPurchaseOrder: async (purchaseOrder: PurchaseOrder) => {
    const response = await httpClient.post(
      PURCHASE_ORDER_ENDPOINTS.createPurchaseOrder,
      purchaseOrder
    );
    return response.data;
  },

  // Update purchase order
  updatePurchaseOrder: async (
    id: string,
    purchaseOrder: Partial<PurchaseOrder>
  ) => {
    const response = await httpClient.post(
      PURCHASE_ORDER_ENDPOINTS.updatePurchaseOrder,
      purchaseOrder
    );
    return response.data;
  },

  // Delete purchase order
  cancelPurchaseOrder: async (cancelPo: PurchaseOrderCancel) => {
    const response = await httpClient.post(
      PURCHASE_ORDER_ENDPOINTS.cancelPurchaseOrder,
      cancelPo
    );
    return response.data;
  },
};

export default purchaseOrderService;
