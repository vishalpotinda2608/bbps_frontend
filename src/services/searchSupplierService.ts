import { AxiosResponse } from "axios";
import { SERACH_ENDPOINTS } from "../environments/endpoint";
import httpClient from "../interceptor/httpClient";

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

const searchService = {
  // search Supplier
  searchSupplier: async (searchSupplier: SearchSupplier) => {
    const response = await httpClient.post(
      SERACH_ENDPOINTS.searchBusiness,
      searchSupplier
    );
    return response.data;

    // const response = {
    //   statusCode: 200,
    //   status: "TS",
    //   message: "TS",
    //   data: {
    //     name: "Supplier ",
    //     alias: "ABC Alias",
    //     mccCode: "1234",
    //     state: "MH",
    //     mobileNumber: "8734973834",
    //     email: "vpotinda@npstx.com",
    //     pincode: "123456",
    //     entityStatus: "ACTIVE",
    //     b2bIds: ["B2B1234", "B2B5678"],
    //   },
    //   requestId: "",
    // };
    // return response;
  },

  // Map Supplier
  mapSupplier: async (mapSupplier) => {
    const response = await httpClient.post(
      SERACH_ENDPOINTS.mapBusiness,
      mapSupplier
    );
    return response.data;

    // return {
    //   statusCode: 200,
    //   message: "Success",
    // };
  },

  // Mapped Suppliers
  getMappedSuppliers: async (
    buyerId: string,
    page: number = 0,
    size: number = 10,
    tab: string = "saved"
  ) => {
    const params =
      tab === "saved"
        ? `${buyerId}&page=${page}&size=${size}`
        : `${buyerId}&statuses=INACTIVE&page=${page}&size=${size}`;
    const response = await httpClient.get(SERACH_ENDPOINTS.mappedList + params);
    return response.data;

    // const response = {
    //   statusCode: 200,
    //   status: "TS",
    //   message: "TS",
    //   data: {
    //     responseList: [
    //       {
    //         id: "681c6be5cc3f75554f1e3faa",
    //         buyerId: "B2B-TEST-MUM-MA-250508-333",
    //         mobile: "9876543210",
    //         name: "Supplier 123",
    //         alias: "ABC Alias 122",
    //         mccCode: "1235",
    //         state: "MH",
    //         pincode: "123453",
    //         entityStatus: "ACTIVE",
    //         b2bIds: ["B2B-TEST-MUM-MA-250504-483"],
    //       },
    //       {
    //         id: "681c6be5cc3f75554f1e3faahg",
    //         buyerId: "B2B-TEST-MUM-MA-250508-333",
    //         mobile: "9876543210",
    //         name: "Supplier 123",
    //         alias: "ABC Alias 122",
    //         mccCode: "1235",
    //         state: "MH",
    //         pincode: "123453",
    //         entityStatus: "ACTIVE",
    //         b2bIds: ["B2B-TEST-MUM-MA-250504-483"],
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
    // };

    // return response;
  },

  // Map Supplier
  sendInvireSupplier: async (mapSupplier) => {
    const response = await httpClient.post(
      SERACH_ENDPOINTS.mapBusiness,
      mapSupplier
    );
    return response.data;
    // return {
    //   statusCode: 200,
    //   message: "Success",
    // };
  },
};

export default searchService;
