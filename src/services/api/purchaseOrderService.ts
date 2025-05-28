
import httpClient from './httpClient';

export interface PurchaseOrder {
  id?: string;
  orderName: string;
  orderDate: string;
  deliveryDate: string;
  supplierName: string;
  supplierCode: string;
  // Add other fields as needed
}

const purchaseOrderService = {
  // Get all purchase orders
  getAllPurchaseOrders: async () => {
    const response = await httpClient.get('/purchase-orders');
    return response.data;
  },
  
  // Get purchase order by ID
  getPurchaseOrderById: async (id: string) => {
    const response = await httpClient.get(`/purchase-orders/${id}`);
    return response.data;
  },
  
  // Create new purchase order
  createPurchaseOrder: async (purchaseOrder: PurchaseOrder) => {
    const response = await httpClient.post('/purchase-orders', purchaseOrder);
    return response.data;
  },
  
  // Update purchase order
  updatePurchaseOrder: async (id: string, purchaseOrder: Partial<PurchaseOrder>) => {
    const response = await httpClient.put(`/purchase-orders/${id}`, purchaseOrder);
    return response.data;
  },
  
  // Delete purchase order
  deletePurchaseOrder: async (id: string) => {
    const response = await httpClient.delete(`/purchase-orders/${id}`);
    return response.data;
  }
};

export default purchaseOrderService;
