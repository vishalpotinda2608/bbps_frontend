import { SERACH_ENDPOINTS } from "../endpoint";
import httpClient from "./httpClient";

export interface SearchSupplier {
  searchType: string;
  value: string;
}

export interface MapSuplier {
  name: string;
  alias: string;
  state: string;
  mobileNumber: string;
  email: string;
  b2bIds: string;
  entityStatus: string;
  pincode: string;
  mccCode: string;
}

const supplierService = {
  // search Supplier
  searchSupplier: async (searchSupplier: SearchSupplier) => {
    const response = await httpClient.post(
      SERACH_ENDPOINTS.searchBusiness,
      searchSupplier
    );
    return response.data;
  },

  // Map Supplier
  mapSupplier: async (mapSupplier: MapSuplier) => {
    const response = await httpClient.post(
      SERACH_ENDPOINTS.mapBusiness,
      mapSupplier
    );
    return response.data;
  },

  // Mapped Suppliers
  getMappedSuppliers: async (supplierId: string) => {
    const response = await httpClient.get(
      SERACH_ENDPOINTS.mappedList + `${supplierId}`
    );
    return response.data;
  },
};

export default supplierService;
