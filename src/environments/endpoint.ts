const BASE_URL = "https://test-bc2b.timepayonline.com/uatbbps/v1/";
const AUTH_TOKEN = "https://test-bc2b.timepayonline.com/uatbbps/api/auth/login";
const AUTH_ENQUIRY_URL="https://test-bc2b.timepayonline.com/uatbbps/api/enquiry";


// const BASE_URL = "http://10.103.31.43:8080/v1/";
// const AUTH_TOKEN = "http://10.103.31.43:8080/api/auth/login";
// const AUTH_ENQUIRY_URL='http://10.103.31.43:8080/api/enquiry';


const ONBOARDING_END_POINTS = {
  generateB2bId: BASE_URL + "onboard/generate/b2bids",
  fetchUserData: BASE_URL + "onboard/fetch-user",
  verifyPan: BASE_URL + "onboard/verify/pan",
  verifyB2bId: BASE_URL + "onboard/b2bid/verify",
  addNewBusinessDetails: BASE_URL + "onboard/add-business-details",
  addBusinessIdentifier: BASE_URL + "onboard/add-business-identifier",
  editBusinessDetails: BASE_URL + "onboard/edit-business-details",
  editBusinessIdentifier: BASE_URL + "onboard/edit-business-identifier",
  addBusinessAddress: BASE_URL + "onboard/add-address",
  editBusinessAddress: BASE_URL + "onboard/edit-address",
  addAccountInfo: BASE_URL + "onboard/add-account-info",
  editAccountInfo: BASE_URL + "onboard/edit-account-info",
  uploadDocuments: BASE_URL + "onboard/upload-document",
  registerEntity: BASE_URL + "onboard/regEntity",
  checkUser: BASE_URL + "onboard/check-user",
  enquiryStatus: AUTH_ENQUIRY_URL,
  downloadDocument: BASE_URL + "onboard/download-document",
  saveOtherDeatils: BASE_URL + "onboard/user/other-details",
  editOtherDetails: BASE_URL + "onboard/user/other-details/edit",
};

const SERACH_ENDPOINTS = {
  searchBusiness: BASE_URL + "search/entity/search",
  mapBusiness: BASE_URL + "search/entity/map",
  mappedList: BASE_URL + "search/entity/map/list?buyerId=",
};

const INVOICE_ENDPOINTS = {
  invoiceDetails: BASE_URL + "invoice/details/",
  getAllInvoices: BASE_URL + "invoice/list/",
  getAllDueInvoces: BASE_URL + "invoice/list/due-invoices/",
  getInvoiceByPaymentStatus: BASE_URL + "invoice/payment-status/",
  confirmInvoice: BASE_URL + "invoice/confirm-invoice",
  searchInvoice: BASE_URL + "invoice/filter-invoice/",
  getAllPendingInvoices: BASE_URL + "invoice/payment-status/",
};

const PROFORMA_ENDPOINTS = {
  getAllInvoices: BASE_URL + "proforma_invoice/list/", // /buyerId
  getAllPendingInvoices: BASE_URL + "invoice/payment-status/",
  invoiceDetails: BASE_URL + "proforma_invoice/details/", // /invoiceId or ObjectId
  confirmInvoice: BASE_URL + "proforma_invoice/confirm-invoice",
};

const PURCHASE_ORDER_ENDPOINTS = {
  createPurchaseOrder: BASE_URL + "purchaseOrder/create",
  updatePurchaseOrder: BASE_URL + "purchaseOrder/edit",
  cancelPurchaseOrder: BASE_URL + "purchaseOrder/cancel",
  confirmPurchaseOrder: BASE_URL + "req-confirm-purchase-order",
  getActivePurchaseOrder: BASE_URL + "purchaseOrder",
  getAllPurchaseOrder: BASE_URL + "purchaseOrder",
  getPurchaseOrderDetails: BASE_URL + "purchaseOrder",
  search: BASE_URL + "purchaseOrder/search/",
};

const PROFILE_ENDPOINTS = {
  editBusinessDetails: BASE_URL + "onboard/edit-business-details",
  editBusinessIdentifier: BASE_URL + "onboard/edit-business-identifier",
  editBusinessAddress: BASE_URL + "onboard/edit-address",
  editAccountInfo: BASE_URL + "onboard/edit-account-info",
  editOtherDeatils: BASE_URL + "apiPending",
  editProfile: BASE_URL + "profile/edit",
  deactivateUser: BASE_URL + "onboard/deactivate",
  reactivateUser: BASE_URL + "onboard/reactivate",
};

const PAYMENT_ENDPOINTS = {
  getDueInvoice: BASE_URL + "payments/due",
  getInvoiceDetails: BASE_URL + "payments/simple-detail",
  searchInvoice: BASE_URL + "",
  getInvoiceHistory: BASE_URL + "payments/history",
  searchInvoiceHistory: BASE_URL + "",
  recordPayment: BASE_URL + "payments/create",
  getInvoiceHistoryDetails: BASE_URL + "payments/detail",
  searchInvoiceHistoryByDate: BASE_URL + "invoice/filter-invoice",
  searchInvoiceByDate: BASE_URL + "invoice/filter-invoice",
};

const DASHBOARD_ENDPOINTS = {
  getPayoutDetails: BASE_URL + "payments/summary?buyerId=",
  getPurchaseOrderCount: BASE_URL + "purchaseOrder/count",
  getInvoiceCount: BASE_URL + "invoice/count",
  getProformaInvoiceCount: BASE_URL + "proforma_invoice/count_PI",
};

const STATE_CITY_ENPOINTS = {
  getState: "https://countriesnow.space/api/v0.1/countries/states",
  getCity: "https://countriesnow.space/api/v0.1/countries/state/cities",
  validatePincode:"https://api.postalpincode.in/pincode"
};

export {
  BASE_URL,
  ONBOARDING_END_POINTS,
  SERACH_ENDPOINTS,
  INVOICE_ENDPOINTS,
  PURCHASE_ORDER_ENDPOINTS,
  AUTH_TOKEN,
  PROFILE_ENDPOINTS,
  PAYMENT_ENDPOINTS,
  DASHBOARD_ENDPOINTS,
  PROFORMA_ENDPOINTS,
  AUTH_ENQUIRY_URL,
  STATE_CITY_ENPOINTS,
};
