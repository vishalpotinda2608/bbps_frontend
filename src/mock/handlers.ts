import type { InternalAxiosRequestConfig } from "axios";
import {
  asyncAccepted,
  mockBuyerUser,
  citiesForState,
  mockDuePayments,
  mockInvoiceDetail,
  mockInvoices,
  mockPaymentHistory,
  mockPaymentHistoryDetail,
  mockPaymentSimpleDetail,
  mockPaymentSummary,
  mockPoDetail,
  mockProformaInvoices,
  mockPurchaseOrders,
  mockSearchEntities,
  mockStates,
  mockSuppliers,
  ok,
  paginate,
} from "./data";
import { MOCK_BUYER_B2B_ID } from "./config";
import {
  applyOnboardingMutation,
  getMockFetchUser,
  getMockStage,
  mockUserExists,
} from "./session";

export type MockResult = { status: number; data: unknown };

function pathOf(url = ""): string {
  try {
    if (url.startsWith("http")) {
      return new URL(url).pathname + new URL(url).search;
    }
  } catch {
    /* ignore */
  }
  return url;
}

function queryOf(url = ""): URLSearchParams {
  const qIndex = url.indexOf("?");
  if (qIndex >= 0) return new URLSearchParams(url.slice(qIndex + 1));
  try {
    if (url.startsWith("http")) return new URL(url).searchParams;
  } catch {
    /* ignore */
  }
  return new URLSearchParams();
}

function pageParams(url: string) {
  const q = queryOf(url);
  return {
    page: Number(q.get("page") || 0),
    size: Number(q.get("size") || 10),
    statuses: q.get("statuses"),
    buyerId: q.get("buyerId"),
    invoiceId: q.get("invoiceId"),
    InvoiceNumber: q.get("InvoiceNumber"),
  };
}

/** Route every BBPS / geo / auth request to in-memory mock data. */
export function handleMockRequest(
  config: InternalAxiosRequestConfig,
): MockResult {
  const method = (config.method || "get").toLowerCase();
  const rawUrl = config.url || "";
  const full =
    rawUrl.startsWith("http") || !config.baseURL
      ? rawUrl
      : `${config.baseURL.replace(/\/$/, "")}/${rawUrl.replace(/^\//, "")}`;
  const path = pathOf(full);
  const lower = path.toLowerCase();

  // ---- Auth ----
  if (method === "post" && lower.includes("/api/auth/login")) {
    return {
      status: 200,
      data: {
        data: {
          accessToken: "mock-access-token-bbps",
          tokenType: "Bearer",
          expiresIn: 86400,
        },
        message: "SUCCESS",
        statusCode: 200,
      },
    };
  }

  if (method === "get" && lower.includes("/logout")) {
    return { status: 200, data: ok({ loggedOut: true }) };
  }

  // ---- Enquiry (async ops + search) ----
  if (method === "get" && lower.includes("/api/enquiry/")) {
    const requestId = path.split("/api/enquiry/")[1]?.split("?")[0] || "";
    if (requestId.startsWith("mock-search")) {
      return {
        status: 200,
        data: {
          status: "TS",
          message: "SUCCESS",
          reqId: requestId,
          data: { entityInfo: mockSearchEntities },
        },
      };
    }
    return {
      status: 200,
      data: {
        status: "TS",
        message: "SUCCESS",
        reqId: requestId,
        data: {},
      },
    };
  }

  // ---- Onboarding ----
  if (method === "get" && lower.includes("/onboard/check-user")) {
    return {
      status: 200,
      data: {
        data: { userExists: mockUserExists() },
        statusCode: 200,
        message: "SUCCESS",
      },
    };
  }

  if (method === "get" && lower.includes("/onboard/fetch-user")) {
    return { status: 200, data: ok(getMockFetchUser()) };
  }

  if (method === "post" && lower.includes("/onboard/verify/pan")) {
    applyOnboardingMutation(path);
    return {
      status: 201,
      data: {
        statusCode: 201,
        status: "TS",
        message: "ACCEPTED",
        requestId: `mock-pan-${Date.now()}`,
        data: { b2bId: MOCK_BUYER_B2B_ID },
        success: true,
      },
    };
  }

  if (method === "get" && lower.includes("/onboard/generate/b2bids")) {
    // B2bIdSection expects Axios res.data = { statusCode, data: string[] }
    // Format: PREFIX-MAINIDENTIFIER-SUFFIX (e.g. ACME-REG12345-RETAIL)
    return {
      status: 200,
      data: {
        statusCode: 200,
        status: "TS",
        message: "SUCCESS",
        data: [
          "ACME-REG12345-RETAIL",
          "ACME-GST29AAA-BUYER",
          "TIMEPAY-REG67890-TRADE",
          "BHARAT-PAN1234F-CORP",
        ],
        requestId: `mock-b2bids-${Date.now()}`,
        success: true,
      },
    };
  }

  if (method === "post" && lower.includes("/onboard/b2bid/verify")) {
    return {
      status: 201,
      data: {
        statusCode: 201,
        status: "TS",
        message: "ACCEPTED",
        requestId: `mock-b2b-verify-${Date.now()}`,
        data: { available: true },
        success: true,
      },
    };
  }

  if (
    method === "post" &&
    (lower.includes("/onboard/add-") ||
      lower.includes("/onboard/upload-document") ||
      lower.includes("/onboard/regentity") ||
      lower.includes("/onboard/user/other-details"))
  ) {
    applyOnboardingMutation(path);
    if (lower.includes("upload-document")) {
      return {
        status: 200,
        data: ok({ documentInfo: { docId: `doc-mock-${Date.now()}` } }),
      };
    }
    return { status: 201, data: asyncAccepted() };
  }

  if (
    method === "put" &&
    (lower.includes("/onboard/edit-") ||
      lower.includes("/onboard/user/other-details/edit"))
  ) {
    return { status: 200, data: ok({ updated: true }) };
  }

  if (method === "get" && lower.includes("/onboard/download-document")) {
    return {
      status: 200,
      data: ok({
        content: "bW9jay1kb2N1bWVudC1jb250ZW50",
        documentName: "mock-document.pdf",
      }),
    };
  }

  if (
    method === "post" &&
    (lower.includes("/onboard/deactivate") ||
      lower.includes("/onboard/reactivate"))
  ) {
    return { status: 200, data: ok({ status: "OK" }) };
  }

  if (method === "post" && lower.includes("/profile/edit")) {
    return { status: 200, data: ok({ updated: true }) };
  }

  // ---- Search / map suppliers ----
  if (method === "post" && lower.includes("/search/entity/search")) {
    return {
      status: 201,
      data: {
        statusCode: 201,
        requestId: `mock-search-${Date.now()}`,
        message: "ACCEPTED",
      },
    };
  }

  if (method === "post" && lower.includes("/search/entity/map")) {
    return { status: 200, data: ok({ mapped: true }, 200) };
  }

  if (method === "get" && lower.includes("/search/entity/map/list")) {
    const { page, size, statuses } = pageParams(full);
    let list = mockSuppliers;
    if (statuses === "INACTIVE") {
      list = mockSuppliers.filter((s) => s.entityStatus === "INACTIVE");
    } else {
      list = mockSuppliers.filter((s) => s.entityStatus !== "INACTIVE");
    }
    return { status: 200, data: ok(paginate(list, page, size)) };
  }

  // ---- Purchase orders ----
  if (method === "post" && lower.includes("/purchaseorder/create")) {
    return {
      status: 201,
      data: {
        statusCode: 201,
        status: "TS",
        message: "ACCEPTED",
        data: { status: "CREATION_IN_PROGRESS" },
        requestId: `mock-po-create-${Date.now()}`,
        success: true,
      },
    };
  }
  if (method === "post" && lower.includes("/purchaseorder/edit")) {
    return {
      status: 201,
      data: {
        statusCode: 201,
        status: "TS",
        message: "ACCEPTED",
        data: { status: "UPDATION IN PROGRESS" },
        requestId: `mock-po-edit-${Date.now()}`,
        success: true,
      },
    };
  }
  if (method === "post" && lower.includes("/purchaseorder/cancel")) {
    return { status: 200, data: ok({ cancelled: true }) };
  }
  if (method === "post" && lower.includes("req-confirm-purchase-order")) {
    return { status: 200, data: ok({ confirmed: true }) };
  }

  if (method === "get" && /\/purchaseorder\/search\//i.test(path)) {
    const poNumber = decodeURIComponent(
      path.split(/\/purchaseorder\/search\//i)[1]?.split("?")[0] || "",
    );
    const found = mockPurchaseOrders.find(
      (p) => p.buyerPONumber.toLowerCase() === poNumber.toLowerCase(),
    );
    if (!found) {
      return {
        status: 404,
        data: { statusCode: 404, message: "Not found", data: null },
      };
    }
    return { status: 200, data: ok(found) };
  }

  if (method === "get" && /\/purchaseorder\/[^/]+\/detail/i.test(path)) {
    const poId = path.match(/\/purchaseorder\/([^/]+)\/detail/i)?.[1] || "";
    return { status: 200, data: ok(mockPoDetail(decodeURIComponent(poId))) };
  }

  if (method === "get" && lower.includes("/purchaseorder/count")) {
    return {
      status: 200,
      data: ok({ count: mockPurchaseOrders.length }),
    };
  }

  if (
    method === "get" &&
    (lower.includes("/purchaseorder?") ||
      lower.endsWith("/purchaseorder") ||
      /\/purchaseorder$/i.test(path.split("?")[0]))
  ) {
    const { page, size } = pageParams(full);
    const q = queryOf(full);
    const status = q.get("status");
    let list = mockPurchaseOrders;
    if (status === "ACTIVE") {
      // Active tab: created / in-flight POs (exclude cancelled & failed)
      list = mockPurchaseOrders.filter(
        (p) =>
          !["CANCELLED", "PO Cancelled", "CREATION_FAILED", "UPDATION_FAILED"].includes(
            p.status,
          ),
      );
    }
    return { status: 200, data: ok(paginate(list, page, size)) };
  }

  // ---- Invoices ----
  if (method === "get" && lower.includes("/invoice/count")) {
    return { status: 200, data: ok({ count: mockInvoices.length }) };
  }

  if (method === "get" && lower.includes("/invoice/list/due-invoices/")) {
    const { page, size } = pageParams(full);
    const due = mockInvoices.filter(
      (i) => i.status === "Unpaid" || i.status === "SENT TO BUYER",
    );
    return { status: 200, data: ok(paginate(due, page, size)) };
  }

  if (method === "get" && lower.includes("/invoice/list/")) {
    const { page, size } = pageParams(full);
    return { status: 200, data: ok(paginate(mockInvoices, page, size)) };
  }

  if (method === "get" && lower.includes("/invoice/payment-status/")) {
    const { page, size } = pageParams(full);
    const unpaid = mockInvoices.filter(
      (i) => i.status === "Unpaid" || i.status === "SENT TO BUYER",
    );
    return { status: 200, data: ok(paginate(unpaid, page, size)) };
  }

  if (method === "get" && lower.includes("/invoice/filter-invoice")) {
    const { InvoiceNumber } = pageParams(full);
    const found =
      mockInvoices.find(
        (i) =>
          !InvoiceNumber ||
          i.supplierInvoiceNumber
            .toLowerCase()
            .includes(InvoiceNumber.toLowerCase()),
      ) || mockInvoices[0];
    return { status: 200, data: ok(found) };
  }

  if (method === "get" && lower.includes("/invoice/details/")) {
    const id = path.split("/invoice/details/")[1]?.split("?")[0] || "";
    return { status: 200, data: ok(mockInvoiceDetail(decodeURIComponent(id))) };
  }

  if (method === "post" && lower.includes("/invoice/confirm-invoice")) {
    return { status: 201, data: asyncAccepted({ confirmed: true }) };
  }

  // ---- Proforma ----
  if (method === "get" && lower.includes("/proforma_invoice/count")) {
    return { status: 200, data: ok({ count: mockProformaInvoices.length }) };
  }

  if (method === "get" && lower.includes("/proforma_invoice/list/")) {
    const { page, size } = pageParams(full);
    return {
      status: 200,
      data: ok(paginate(mockProformaInvoices, page, size)),
    };
  }

  if (method === "get" && lower.includes("/proforma_invoice/details/")) {
    const id =
      path.split("/proforma_invoice/details/")[1]?.split("?")[0] || "";
    return {
      status: 200,
      data: ok(mockInvoiceDetail(decodeURIComponent(id))),
    };
  }

  if (
    method === "post" &&
    lower.includes("/proforma_invoice/confirm-invoice")
  ) {
    return { status: 201, data: asyncAccepted({ confirmed: true }) };
  }

  // ---- Payments ----
  if (method === "get" && lower.includes("/payments/summary")) {
    return { status: 200, data: ok(mockPaymentSummary) };
  }

  if (method === "get" && lower.includes("/payments/due")) {
    const { page, size } = pageParams(full);
    return { status: 200, data: ok(paginate(mockDuePayments, page, size)) };
  }

  if (method === "get" && lower.includes("/payments/history")) {
    const { page, size } = pageParams(full);
    return { status: 200, data: ok(paginate(mockPaymentHistory, page, size)) };
  }

  if (method === "get" && lower.includes("/payments/simple-detail")) {
    const { invoiceId } = pageParams(full);
    return {
      status: 200,
      data: ok(mockPaymentSimpleDetail(invoiceId || "")),
    };
  }

  if (method === "get" && lower.includes("/payments/detail")) {
    const { invoiceId } = pageParams(full);
    return {
      status: 200,
      data: ok(mockPaymentHistoryDetail(invoiceId || "")),
    };
  }

  if (method === "post" && lower.includes("/payments/create")) {
    return {
      status: 201,
      data: {
        ...asyncAccepted({ utr: `UTR-MOCK-${Date.now()}` }),
        message: "Payment recorded",
      },
    };
  }

  // Empty search endpoints in endpoint.ts — still respond
  if (
    method === "get" &&
    (full === "" || full.endsWith("/v1/") || full.endsWith("/v1"))
  ) {
    return { status: 200, data: ok(mockDuePayments) };
  }

  // ---- Geo / states (countriesnow.space — match pathname; hostname is stripped) ----
  if (
    (method === "post" || method === "get") &&
    lower.includes("/countries/states")
  ) {
    return { status: 200, data: mockStates };
  }

  if (
    method === "get" &&
    (lower.includes("/countries/state/cities") ||
      lower.includes("/countries/cities"))
  ) {
    const q = queryOf(full);
    // Also read axios params if query was not inlined in URL
    const state =
      q.get("state") ||
      (config.params?.state as string) ||
      "KARNATAKA";
    return {
      status: 200,
      data: {
        error: false,
        msg: `cities in state ${state} of country India retrieved`,
        data: citiesForState(state),
      },
    };
  }

  // ---- Fallback stubs ----
  if (method === "get" && lower.includes("/suppliers")) {
    return { status: 200, data: ok(mockSuppliers) };
  }

  if (method === "get" && lower.includes("/business-details")) {
    return { status: 200, data: ok(mockBuyerUser.pan.businesses[0]) };
  }

  console.warn("[mock] Unhandled request:", method.toUpperCase(), full);
  return {
    status: 200,
    data: ok({ mock: true, path: full, method }),
  };
}
