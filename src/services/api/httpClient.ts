import axios, {
  AxiosError,
  AxiosInstance,
  InternalAxiosRequestConfig,
  AxiosResponse,
} from "axios";

// Base API configuration
const API_BASE_URL = "https://api.example.com";

const httpClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 60000, // 60 seconds
});

// Request interceptor
httpClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = localStorage.getItem("auth_token");
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    if (config.url.includes("/payments/simple-detail?invoiceId")) {
      config.headers.GEO_CODE = `19.1981882,72.9477347`;
    } else {
      config.headers.GEOCODE = `19.1981882,72.9477347`;
    }

    // config.headers.GEOCODE = `19.1981882,72.9477347`

    // if (location || location !== ""){
    //   config.headers.GEO_CODE = `${location.latitude},${location.longitude}`
    // }

    return config;
  },
  (error: AxiosError) => {
    return Promise.reject(error);
  }
);

// Response interceptor
// httpClient.interceptors.response.use(
//   (response: AxiosResponse) => {
//     return response;
//   },
//   (error: AxiosError) => {
//     const status = error.response?.status;

//     switch (status) {
//       case 401:
//         toast({
//           title: "Session Expired",
//           description: "Please login again to continue.",
//           variant: "destructive",
//         });
//         break;

//       case 403:
//         toast({
//           title: "Access Denied",
//           description: "You don't have permission to access this resource.",
//           variant: "destructive",
//         });
//         break;

//       case 404:
//         toast({
//           title: "Not Found",
//           description: "The requested resource was not found.",
//           variant: "destructive",
//         });
//         break;

//       case 500:
//       case 502:
//       case 503:
//       case 504:
//         toast({
//           title: "Server Error",
//           description: "Something went wrong. Please try again later.",
//           variant: "destructive",
//         });
//         break;

//       default:
//         toast({
//           title: "Error",
//           description: error.message || "An unexpected error occurred.",
//           variant: "destructive",
//         });
//     }

//     return Promise.reject(error);
//   }
// );

export default httpClient;
