export type UpiAppId =
  | "paytm"
  | "phonepe"
  | "amazon"
  | "gpay"
  | "sbi"
  | "icici"
  | "timepay"
  | string;

export type UpiPaymentParams = {
  payeeVpa: string;
  payeeName: string;
  amount: number | string;
  transactionNote?: string;
  transactionRef?: string;
  appId?: UpiAppId | null;
};

const buildQuery = ({
  payeeVpa,
  payeeName,
  amount,
  transactionNote,
  transactionRef,
}: UpiPaymentParams) => {
  const params = new URLSearchParams({
    pa: payeeVpa,
    pn: payeeName,
    am: Number(amount || 0).toFixed(2),
    cu: "INR",
  });

  if (transactionNote) params.set("tn", transactionNote.slice(0, 50));
  if (transactionRef) params.set("tr", transactionRef.slice(0, 35));

  return params.toString();
};

/** Build app-specific or generic UPI deep link. */
export const buildUpiPaymentUrl = (params: UpiPaymentParams): string => {
  const query = buildQuery(params);
  const appId = (params.appId || "").toLowerCase();

  switch (appId) {
    case "phonepe":
      return `phonepe://pay?${query}`;
    case "gpay":
    case "googlepay":
      return `tez://upi/pay?${query}`;
    case "paytm":
      return `paytmmp://pay?${query}`;
    case "amazon":
      return `amazonpay://upi/pay?${query}`;
    case "sbi":
      return `sbiupi://upi/pay?${query}`;
    case "icici":
      return `iMobile://upi/pay?${query}`;
    case "timepay":
    default:
      return `upi://pay?${query}`;
  }
};

/** Generic UPI fallback used if the selected app scheme fails. */
export const buildGenericUpiUrl = (params: UpiPaymentParams): string =>
  `upi://pay?${buildQuery(params)}`;

/**
 * Opens a UPI payment link in the device UPI app / chooser.
 * Works in mobile browsers and Android/iOS WebViews.
 */
export const openUpiPaymentLink = (params: UpiPaymentParams): string => {
  const primaryUrl = buildUpiPaymentUrl(params);
  const fallbackUrl = buildGenericUpiUrl(params);

  try {
    // Prefer navigating so mobile WebViews / browsers hand off to the UPI app
    window.location.href = primaryUrl;

    // If a specific app scheme did not resolve, fall back to the UPI chooser
    if (primaryUrl !== fallbackUrl) {
      window.setTimeout(() => {
        if (document.visibilityState === "visible") {
          window.location.href = fallbackUrl;
        }
      }, 1500);
    }
  } catch {
    window.location.href = fallbackUrl;
  }

  return primaryUrl;
};

export const extractVpa = (value?: string | null): string | null => {
  if (!value) return null;
  const match = value.match(/[a-zA-Z0-9.\-_]{2,}@[a-zA-Z]{2,}/);
  return match ? match[0] : null;
};
