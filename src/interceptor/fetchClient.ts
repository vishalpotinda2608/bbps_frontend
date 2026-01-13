import { BASE_URL } from "@/services/endpoint";

type FetchOptions = {
  method?: "GET" | "POST" | "PUT" | "DELETE" | "PATCH";
  body?: any;
  headers?: HeadersInit;
  signal?: AbortSignal;
  timeout?: number;
};

const DEFAULT_TIMEOUT = 60000; // 60 seconds

const fetchClient = async <T = any>(
  url: string,
  options: FetchOptions = {}
): Promise<T> => {
  const controller = new AbortController();
  const timeout = options.timeout ?? DEFAULT_TIMEOUT;

  // 🔁 If caller provides a signal, chain it
  const signal = options.signal ?? controller.signal;

  // ⏱️ Timeout handling
  const timeoutId = setTimeout(() => {
    controller.abort();
  }, timeout);

  try {
    const token = localStorage.getItem("auth_token");

    const response = await fetch(`${url}`, {
      method: options.method || "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: token ? `Bearer ${token}` : "",
        GEOCODE: "19.1981882,72.9477347",
        ...options.headers,
      },
      body: options.body ? JSON.stringify(options.body) : undefined,
      signal,
    });

    clearTimeout(timeoutId);

    // ❌ HTTP-level error
    if (!response.ok) {
      const errorBody = await response.json().catch(() => null);
      throw {
        status: response.status,
        message: errorBody?.message || response.statusText,
      };
    }

    return (await response.json()) as T;
  } catch (error: any) {
    clearTimeout(timeoutId);

    // 🟢 Abort is expected
    if (error.name === "AbortError") {
      throw error;
    }

    // 🔴 Network / server error
    throw {
      status: error.status || 500,
      message: error.message || "Network error",
    };
  }
};

export default fetchClient;
