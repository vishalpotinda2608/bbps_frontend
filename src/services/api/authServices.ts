import httpClient from "./httpClient";

export interface LoginState {
  mobileNumber: string;
  deviceId: string;
  isNewUser: boolean;
  token: string;
  stage: string;
}
const authService = {
  login: async () => {
    const response = await httpClient.get("/login");
    return response.data;
  },

  logout: async () => {
    const response = await httpClient.get("/logout");
    return response.data;
  },
};

export default authService;
