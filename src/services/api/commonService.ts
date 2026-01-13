import httpClient from "../../interceptor/httpClient";
import { AUTH_ENQUIRY_URL } from "../endpoint";

const commonService = {
  checkEnquiryStatus: async (requestId: string) => {
    const response = await httpClient.get(AUTH_ENQUIRY_URL+'/' + requestId);
    return response.data;
  },
};

export default commonService;
