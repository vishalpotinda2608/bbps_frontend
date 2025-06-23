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
  // Create new purchase order
  createPurchaseOrder: async (purchaseOrder: any) => {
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
  getActivePurchaseOrder: async (supplierId, page = 0, size = 10) => {
    const response = await httpClient.get(
      PURCHASE_ORDER_ENDPOINTS.getActivePurchaseOrder +
        `?status=ACTIVE&supplierId=${supplierId}&page=${page}&size=${size}`
    );  
    return response.data || [];
  
  },

  // Get Active Purchase Order
  getAllPurchaseOrder: async (supplierId, page = 0, size = 10) => {
    const response = await httpClient.get(
      PURCHASE_ORDER_ENDPOINTS.getActivePurchaseOrder +
        `?status=ALL&supplierId=${supplierId}&page=${page}&size=${size}`
    );
    return response.data || [];
  },

  // Get Purchase Order by POID
  getPurchaseOrderByPONumber: async (poID) => {
    const response = await httpClient.get(
      PURCHASE_ORDER_ENDPOINTS.getPurchaseOrderDetails + `/${poID}/detail`
    );
    return response.data;
  },
};

export default purchaseOrderService;
