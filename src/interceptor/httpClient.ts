import axios, {
  AxiosError,
  AxiosInstance,
  InternalAxiosRequestConfig,
  AxiosResponse,
} from "axios";
import { BASE_URL } from "../environments/endpoint";
import { isMockMode, mockAdapter } from "../mock";

const httpClient: AxiosInstance = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 60000,
  ...(isMockMode ? { adapter: mockAdapter } : {}),
});

if (isMockMode) {
  console.info("[BBPS] Mock mode enabled — all API calls use local mock data");
}

// =======================
// REQUEST INTERCEPTOR
// =======================
httpClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = localStorage.getItem("auth_token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    config.headers.GEOCODE = "19.1981882,72.9477347";

    // ✅ IMPORTANT: ensure signal exists if passed
    if (config.signal) {
      config.signal.addEventListener("abort", () => {
        // Axios listens to AbortController internally
      });
    }

    return config;
  },
  (error: AxiosError) => Promise.reject(error),
);

// =======================
// RESPONSE INTERCEPTOR
// =======================
httpClient.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error: AxiosError) => {
    console.log(error.status);

    // if (error?.status === 403) {
    //   navigate("/dashboard");
    // }

    if (axios.isCancel(error) || error.code === "ERR_CANCELED") {
      return Promise.reject({ canceled: true });
    }
    
    if (error.response) {
      return Promise.reject(error.response.data);
    }

    return Promise.reject(error);
  },
);

export default httpClient;
