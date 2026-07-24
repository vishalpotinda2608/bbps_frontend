import type { AxiosAdapter, AxiosResponse } from "axios";
import { handleMockRequest } from "./handlers";
import { mockDelay } from "./config";

export const mockAdapter: AxiosAdapter = async (config) => {
  await mockDelay(200);

  const result = handleMockRequest(config);

  const response: AxiosResponse = {
    data: result.data,
    status: result.status,
    statusText: result.status >= 400 ? "Error" : "OK",
    headers: { "content-type": "application/json" },
    config,
    request: {},
  };

  if (result.status >= 400) {
    const error: any = new Error(`Mock HTTP ${result.status}`);
    error.response = response;
    error.isAxiosError = true;
    error.config = config;
    error.toJSON = () => ({});
    return Promise.reject(error);
  }

  return response;
};
