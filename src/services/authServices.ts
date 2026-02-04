import { AUTH_TOKEN } from "../environments/endpoint";
import httpClient from "../interceptor/httpClient";

export interface LoginState {
  mobileNumber: string;
  deviceId: string;
  isNewUser: boolean;
  token: string;
  stage: string;
}
const authService = {
  login: async (mobile_number) => {
    try {
      const response = await httpClient.post(
        AUTH_TOKEN,
        {
          mobileNumber: mobile_number,
          requestToken: "sample-token-123",
          deviceId: "device-abc-123",
        },
        {
          headers: {
            "X-Parent-App": "phone_pe",
          },
        }
      );

      return response;
    } catch (error) {
      console.log(error);
    }
  },

  logout: async () => {
    const response = await httpClient.get("/logout");
    return response.data;
  },
};

export default authService;
