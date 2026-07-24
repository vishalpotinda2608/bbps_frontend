/** Global mock-mode flag. Set VITE_MOCK_MODE=true in .env to run without UAT. */
const env =
  typeof import.meta !== "undefined" && (import.meta as ImportMeta).env
    ? (import.meta as ImportMeta).env
    : ({} as ImportMetaEnv);

export const isMockMode =
  env.VITE_MOCK_MODE === "true" || env.VITE_MOCK_MODE === "1";

export const MOCK_MOBILE = "9876543210";
export const MOCK_BUYER_B2B_ID = "ACME-REG12345-RETAIL";
export const MOCK_SUPPLIER_B2B_ID = "B2B-SUPPLIER-001";
export const MOCK_BUSINESS_ID = "biz-001";

export const mockDelay = (ms = 250) =>
  new Promise((resolve) => setTimeout(resolve, ms));
