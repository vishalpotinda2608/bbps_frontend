

const PAYMENT_METHOD_OPTIONS = ["Cash", "Cheque", "Bank Transfer"];

const PAYMENT_METHOD_OPTIONS_TO_BE_SEND_TO_BACKEND = {
  Cash: "CASH",
  Cheque: "CHEQUE",
  "Bank Transfer": "BANK_TRANSFER",
  Online: "ONLINE",
  "Timepay UPI": "UPI",
  "Amazon Pay": "WALLET",
  "ICICI Debit Card": "CARD",
  "PhonePe UPI": "UPI",
  "Paytm UPI": "UPI",
};

export { PAYMENT_METHOD_OPTIONS, PAYMENT_METHOD_OPTIONS_TO_BE_SEND_TO_BACKEND };
