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

declare global {
  interface Window {
    Android?: {
      openUpiApp?: (url: string) => boolean | void;
      openUpi?: (url: string) => boolean | void;
      openExternalUrl?: (url: string) => boolean | void;
      openUrl?: (url: string) => boolean | void;
    };
    checkoutUpiIntent?: {
      openUpiApp?: (url: string) => boolean | void;
    };
    BBPSNative?: {
      openUpiApp?: (url: string) => boolean | void;
      openExternalUrl?: (url: string) => boolean | void;
    };
    webkit?: {
      messageHandlers?: {
        openUpi?: { postMessage: (message: unknown) => void };
        openExternalUrl?: { postMessage: (message: unknown) => void };
      };
    };
    ReactNativeWebView?: {
      postMessage: (message: string) => void;
    };
  }
}

const UPI_APP_PACKAGES: Record<string, string> = {
  gpay: "com.google.android.apps.nbu.paisa.user",
  googlepay: "com.google.android.apps.nbu.paisa.user",
  phonepe: "com.phonepe.app",
  paytm: "net.one97.paytm",
  amazon: "in.amazon.mShop.android.shopping",
  sbi: "com.sbi.upi",
  icici: "com.csam.icici.bank.imobile",
};

const encodeUpiValue = (value: string) =>
  encodeURIComponent(value).replace(/%40/g, "@");

const buildQuery = ({
  payeeVpa,
  payeeName,
  amount,
  transactionNote,
  transactionRef,
}: UpiPaymentParams) => {
  const fields: Array<[string, string]> = [
    ["pa", payeeVpa.trim()],
    ["pn", (payeeName || "Merchant").trim()],
    ["am", Number(amount || 0).toFixed(2)],
    ["cu", "INR"],
    // NPCI mode 04 = UPI Intent. Without it several apps ignore the link.
    ["mode", "04"],
  ];

  if (transactionNote) fields.push(["tn", transactionNote.slice(0, 50)]);
  if (transactionRef) fields.push(["tr", transactionRef.slice(0, 35)]);

  return fields
    .filter(([, value]) => value !== "")
    .map(([key, value]) => `${key}=${encodeUpiValue(value)}`)
    .join("&");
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

/** Generic UPI chooser link. */
export const buildGenericUpiUrl = (params: UpiPaymentParams): string =>
  `upi://pay?${buildQuery(params)}`;

/**
 * Android Intent URL with browser_fallback_url so WebView/Chrome
 * returns to the current page instead of a blank screen when no app opens.
 */
export const buildAndroidIntentUrl = (params: UpiPaymentParams): string => {
  const query = buildQuery(params);
  const appId = (params.appId || "").toLowerCase();
  const pkg = UPI_APP_PACKAGES[appId];
  const fallback = encodeURIComponent(window.location.href);

  let intent = `intent://pay?${query}#Intent;scheme=upi;action=android.intent.action.VIEW;category=android.intent.category.BROWSABLE`;

  if (pkg) {
    intent += `;package=${pkg}`;
  }

  intent += `;S.browser_fallback_url=${fallback};end`;
  return intent;
};

export const isLikelyWebView = (): boolean => {
  if (typeof navigator === "undefined") return false;
  const ua = navigator.userAgent || "";
  return (
    /\bwv\b/i.test(ua) ||
    /; wv\)/i.test(ua) ||
    (!/Chrome\/[.0-9]* Mobile/i.test(ua) &&
      /Version\/[.0-9]* Chrome/i.test(ua)) ||
    !!window.ReactNativeWebView ||
    !!window.Android ||
    !!window.BBPSNative ||
    !!window.checkoutUpiIntent ||
    !!window.webkit?.messageHandlers?.openUpi
  );
};

/** Ask native host (if present) to open the UPI intent outside the WebView. */
const openViaNativeBridge = (url: string): boolean => {
  try {
    if (typeof window.Android?.openUpiApp === "function") {
      window.Android.openUpiApp(url);
      return true;
    }
    if (typeof window.Android?.openUpi === "function") {
      window.Android.openUpi(url);
      return true;
    }
    if (typeof window.Android?.openExternalUrl === "function") {
      window.Android.openExternalUrl(url);
      return true;
    }
    if (typeof window.Android?.openUrl === "function") {
      window.Android.openUrl(url);
      return true;
    }
    if (typeof window.BBPSNative?.openUpiApp === "function") {
      window.BBPSNative.openUpiApp(url);
      return true;
    }
    if (typeof window.BBPSNative?.openExternalUrl === "function") {
      window.BBPSNative.openExternalUrl(url);
      return true;
    }
    if (typeof window.checkoutUpiIntent?.openUpiApp === "function") {
      window.checkoutUpiIntent.openUpiApp(url);
      return true;
    }
    if (window.webkit?.messageHandlers?.openUpi) {
      window.webkit.messageHandlers.openUpi.postMessage({ url });
      return true;
    }
    if (window.webkit?.messageHandlers?.openExternalUrl) {
      window.webkit.messageHandlers.openExternalUrl.postMessage({ url });
      return true;
    }
    if (window.ReactNativeWebView?.postMessage) {
      window.ReactNativeWebView.postMessage(
        JSON.stringify({ type: "OPEN_UPI", url }),
      );
      return true;
    }
  } catch {
    return false;
  }
  return false;
};

/** Open UPI without unloading the current SPA page (avoids blank white screen). */
const openWithoutLeavingPage = (url: string) => {
  // 1) Hidden iframe — does not navigate the top-level document
  try {
    const iframe = document.createElement("iframe");
    iframe.style.cssText =
      "display:none;width:0;height:0;border:0;position:absolute";
    iframe.setAttribute("src", url);
    document.body.appendChild(iframe);
    window.setTimeout(() => {
      try {
        iframe.remove();
      } catch {
        // ignore
      }
    }, 2500);
  } catch {
    // ignore
  }

  // 2) Programmatic <a> click — many WebViews intercept this via shouldOverrideUrlLoading
  try {
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.rel = "noreferrer";
    anchor.style.display = "none";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
  } catch {
    // ignore
  }
};

/**
 * Opens a UPI payment link from browser or embedded WebView.
 * Keeps the Payment Option page mounted — never leaves a blank white screen.
 */
export const openUpiPaymentLink = (params: UpiPaymentParams): string => {
  const primaryUrl = buildUpiPaymentUrl(params);
  const genericUrl = buildGenericUpiUrl(params);
  const intentUrl = buildAndroidIntentUrl(params);
  const android =
    typeof navigator !== "undefined" &&
    /Android/i.test(navigator.userAgent || "");

  // Android WebView cannot follow upi:// or intent:// itself. The host app
  // parses the intent URI and starts the UPI app.
  if (android && openViaNativeBridge(intentUrl)) {
    return intentUrl;
  }
  if (openViaNativeBridge(primaryUrl)) {
    return primaryUrl;
  }
  if (primaryUrl !== genericUrl && openViaNativeBridge(genericUrl)) {
    return genericUrl;
  }

  // Safe in-page open only (iframe + anchor).
  // Never use window.location.href — that unloads the SPA into a blank white screen
  // when the WebView does not intercept upi:// / intent:// schemes.
  const firstUrl = android ? intentUrl : primaryUrl;
  openWithoutLeavingPage(firstUrl);

  if (genericUrl !== firstUrl) {
    window.setTimeout(() => {
      if (document.visibilityState === "visible") {
        openWithoutLeavingPage(genericUrl);
      }
    }, 700);
  }

  return firstUrl;
};

export const extractVpa = (value?: string | null): string | null => {
  if (!value) return null;
  const match = value.match(/[a-zA-Z0-9.\-_]{2,}@[a-zA-Z]{2,}/);
  return match ? match[0] : null;
};
