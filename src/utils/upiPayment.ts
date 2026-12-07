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

/** Generic UPI chooser link. */
export const buildGenericUpiUrl = (params: UpiPaymentParams): string =>
  `upi://pay?${buildQuery(params)}`;

/**
 * Android Intent URL — WebViews that intercept non-http schemes
 * (shouldOverrideUrlLoading) open this via ACTION_VIEW reliably.
 */
export const buildAndroidIntentUrl = (params: UpiPaymentParams): string => {
  const query = buildQuery(params);
  const appId = (params.appId || "").toLowerCase();
  const pkg = UPI_APP_PACKAGES[appId];

  // Prefer generic upi scheme so any installed PSP can handle it
  let intent = `intent://pay?${query}#Intent;scheme=upi;action=android.intent.action.VIEW;category=android.intent.category.BROWSABLE`;

  if (pkg) {
    intent += `;package=${pkg}`;
  }

  intent += ";end";
  return intent;
};

export const isLikelyWebView = (): boolean => {
  if (typeof navigator === "undefined") return false;
  const ua = navigator.userAgent || "";
  return (
    /\bwv\b/i.test(ua) ||
    /; wv\)/i.test(ua) ||
    (!/Chrome\/[.0-9]* Mobile/i.test(ua) && /Version\/[.0-9]* Chrome/i.test(ua)) ||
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
    if (window.Android?.openUpiApp?.(url) !== undefined) {
      window.Android.openUpiApp(url);
      return true;
    }
    if (window.Android?.openUpi?.(url) !== undefined) {
      window.Android.openUpi(url);
      return true;
    }
    if (window.Android?.openExternalUrl?.(url) !== undefined) {
      window.Android.openExternalUrl(url);
      return true;
    }
    if (window.Android?.openUrl?.(url) !== undefined) {
      window.Android.openUrl(url);
      return true;
    }
    if (window.BBPSNative?.openUpiApp?.(url) !== undefined) {
      window.BBPSNative.openUpiApp(url);
      return true;
    }
    if (window.BBPSNative?.openExternalUrl?.(url) !== undefined) {
      window.BBPSNative.openExternalUrl(url);
      return true;
    }
    if (window.checkoutUpiIntent?.openUpiApp?.(url) !== undefined) {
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

const navigateWebViewToUrl = (url: string) => {
  // 1) Hidden iframe — some Android WebViews only intercept iframe navigations
  try {
    const iframe = document.createElement("iframe");
    iframe.style.display = "none";
    iframe.src = url;
    document.body.appendChild(iframe);
    window.setTimeout(() => {
      try {
        document.body.removeChild(iframe);
      } catch {
        // ignore
      }
    }, 2000);
  } catch {
    // ignore
  }

  // 2) Top-level navigation — triggers shouldOverrideUrlLoading in native WebView
  try {
    window.location.href = url;
  } catch {
    // ignore
  }
};

/**
 * Opens a UPI payment link from browser or embedded WebView.
 * Order: native JS bridge → Android intent:// → app scheme → generic upi://
 */
export const openUpiPaymentLink = (params: UpiPaymentParams): string => {
  const primaryUrl = buildUpiPaymentUrl(params);
  const genericUrl = buildGenericUpiUrl(params);
  const intentUrl = buildAndroidIntentUrl(params);

  // Prefer native bridge when running inside host WebView app
  if (openViaNativeBridge(primaryUrl)) {
    return primaryUrl;
  }
  if (openViaNativeBridge(genericUrl)) {
    return genericUrl;
  }

  // WebView / Android: intent URL is the most reliable for ACTION_VIEW
  if (isLikelyWebView() || /Android/i.test(navigator.userAgent || "")) {
    navigateWebViewToUrl(intentUrl);

    window.setTimeout(() => {
      if (document.visibilityState === "visible") {
        navigateWebViewToUrl(primaryUrl !== genericUrl ? primaryUrl : genericUrl);
      }
    }, 800);

    window.setTimeout(() => {
      if (document.visibilityState === "visible") {
        navigateWebViewToUrl(genericUrl);
      }
    }, 1600);

    return intentUrl;
  }

  // Mobile browser fallback
  navigateWebViewToUrl(primaryUrl);
  if (primaryUrl !== genericUrl) {
    window.setTimeout(() => {
      if (document.visibilityState === "visible") {
        navigateWebViewToUrl(genericUrl);
      }
    }, 1500);
  }

  return primaryUrl;
};

export const extractVpa = (value?: string | null): string | null => {
  if (!value) return null;
  const match = value.match(/[a-zA-Z0-9.\-_]{2,}@[a-zA-Z]{2,}/);
  return match ? match[0] : null;
};
