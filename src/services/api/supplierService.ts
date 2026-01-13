
import httpClient from '../../interceptor/httpClient';

export interface Supplier {
  id?: string;
  name: string;
  code: string;
  contactPerson: string;
  contactNumber: string;
  email: string;
  address: string;
}

const supplierService = {
  // Get all suppliers
  getAllSuppliers: async () => {
    const response = await httpClient.get('/suppliers');
    return response.data;
  },
  
  // Get supplier by ID
  getSupplierById: async (id: string) => {
    const response = await httpClient.get(`/suppliers/${id}`);
    return response.data;
  },
  
  // Search suppliers
  searchSuppliers: async (query: string) => {
    const response = await httpClient.get(`/suppliers/search?q=${query}`);
    return response.data;
  },
  
  // Create new supplier
  createSupplier: async (supplier: Supplier) => {
    const response = await httpClient.post('/suppliers', supplier);
    return response.data;
  },
  
  // Update supplier
  updateSupplier: async (id: string, supplier: Partial<Supplier>) => {
    const response = await httpClient.put(`/suppliers/${id}`, supplier);
    return response.data;
  },
  
  // Delete supplier
  deleteSupplier: async (id: string) => {
    const response = await httpClient.delete(`/suppliers/${id}`);
    return response.data;
  }
};

export default supplierService;
