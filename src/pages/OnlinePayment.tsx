import PageLayout from "@/components/PageLayout";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  BHARAT_CONNECT_1,
  POWERDBY_NPST_BLACK,
  ICON_TIMEPAY,
  ICON_AMAZON_PAY,
  ICON_ICICI,
  ICON_PHONEPE,
  ICON_PAYTM,
  ICON_GPAY,
  ICON_SBI,
} from "@/constants/images";
import paymentService from "@/services/paymentService";
import { useAppDispatch } from "@/store/hooks";
import { updateErrorDetails } from "@/store/slices/errorSlice";
import {
  extractVpa,
  openUpiPaymentLink,
} from "@/utils/upiPayment";
import { useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const DEFAULT_MERCHANT_VPA = "bbps.merchant@upi";

type PaymentPhase = "idle" | "processing" | "done";

type SavedMethod = {
  id: string;
  name: string;
  subtitle: string;
  logo: "timepay" | "amazon" | "icici" | "phonepe" | "paytm";
  paymentMethod: string;
};

const SAVED_METHODS: SavedMethod[] = [
  {
    id: "timepay",
    name: "Timepay UPI",
    subtitle: "7854594321@timecosmos",
    logo: "timepay",
    paymentMethod: "Timepay UPI",
  },
  {
    id: "amazon",
    name: "Amazon Pay Balance",
    subtitle: "Balance: Rs. 6000.00",
    logo: "amazon",
    paymentMethod: "Amazon Pay",
  },
  {
    id: "icici",
    name: "ICICI Debit Card",
    subtitle: "XXXXXX8753",
    logo: "icici",
    paymentMethod: "ICICI Debit Card",
  },
  {
    id: "phonepe",
    name: "PhonePe UPI",
    subtitle: "7854594321@ptsbi",
    logo: "phonepe",
    paymentMethod: "PhonePe UPI",
  },
  {
    id: "paytm",
    name: "Paytm UPI",
    subtitle: "7854594321@okaxis",
    logo: "paytm",
    paymentMethod: "Paytm UPI",
  },
];

const PAYMENT_ICONS = {
  timepay: ICON_TIMEPAY,
  amazon: ICON_AMAZON_PAY,
  icici: ICON_ICICI,
  phonepe: ICON_PHONEPE,
  paytm: ICON_PAYTM,
  gpay: ICON_GPAY,
  sbi: ICON_SBI,
} as const;

const UPI_APPS = [
  { id: "paytm", label: "Paytm", icon: PAYMENT_ICONS.paytm },
  { id: "phonepe", label: "PhonePe", icon: PAYMENT_ICONS.phonepe },
  { id: "amazon", label: "Amazon Pay", icon: PAYMENT_ICONS.amazon },
  { id: "gpay", label: "GPay", icon: PAYMENT_ICONS.gpay },
  { id: "sbi", label: "SBI", icon: PAYMENT_ICONS.sbi },
  { id: "icici", label: "ICICI", icon: PAYMENT_ICONS.icici },
];

function MethodLogo({ type }: { type: SavedMethod["logo"] }) {
  return (
    <div className="w-10 h-10 rounded-full bg-[#F5F7F8] flex items-center justify-center overflow-hidden shrink-0 border border-gray-100">
      <img
        src={PAYMENT_ICONS[type]}
        alt={type}
        className="w-8 h-8 object-contain"
      />
    </div>
  );
}

export default function OnlinePayment() {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useAppDispatch();
  const {
    paymentAmount = 0,
    invoiceNumber = "",
    supplierName = "Supplier",
    supplierId = "",
    supplierVpa: stateSupplierVpa = "",
    buyerId: stateBuyerId = "",
    createdOn = "",
  } = location.state || {};

  const buyerId =
    stateBuyerId ||
    (typeof window !== "undefined" ? window.localStorage.getItem("B2B") : "") ||
    "";

  const [selectedMethodId, setSelectedMethodId] = useState(SAVED_METHODS[0].id);
  const [selectedUpiApp, setSelectedUpiApp] = useState<string | null>(null);
  const [phase, setPhase] = useState<PaymentPhase>("idle");

  const selectedMethod = useMemo(
    () =>
      SAVED_METHODS.find((method) => method.id === selectedMethodId) ||
      SAVED_METHODS[0],
    [selectedMethodId],
  );

  const amountLabel = Number(paymentAmount || 0).toFixed(2);

  const resolvePayeeVpa = () =>
    extractVpa(stateSupplierVpa) ||
    extractVpa(selectedMethod.subtitle) ||
    DEFAULT_MERCHANT_VPA;

  const resolveAppId = () => selectedUpiApp || selectedMethodId;

  const launchUpiLink = (appOverride?: string | null) => {
    const payeeVpa = resolvePayeeVpa();
    const appId = appOverride || resolveAppId();

    return openUpiPaymentLink({
      payeeVpa,
      payeeName: supplierName || "Supplier",
      amount: paymentAmount,
      transactionNote: `Invoice ${invoiceNumber || ""}`.trim(),
      transactionRef: invoiceNumber || `TXN${Date.now()}`,
      appId,
    });
  };

  const handleUpiAppClick = (appId: string) => {
    setSelectedUpiApp(appId);
    launchUpiLink(appId);
  };

  const handlePayNow = async () => {
    if (!invoiceNumber) {
      dispatch(
        updateErrorDetails({
          title: "Error",
          displayError: "Invoice details missing. Please go back and try again.",
          success: false,
        }),
      );
      return;
    }

    // Open selected UPI app / system UPI chooser with payment details
    launchUpiLink();
    setPhase("processing");

    try {
      const today = new Date();
      const paymentDate = `${today.getFullYear()}-${String(
        today.getMonth() + 1,
      ).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

      const paymentOptionLabel = selectedUpiApp
        ? UPI_APPS.find((app) => app.id === selectedUpiApp)?.label ||
          selectedMethod.paymentMethod
        : selectedMethod.paymentMethod;

      const response = await paymentService.recordPayment({
        invoiceId: invoiceNumber,
        buyerId,
        supplierId,
        paymentMethod: "ONLINE",
        utr: `ONLINE-${Date.now()}`,
        paymentDate,
        amount: {
          netPaidAmount: Number(paymentAmount || 0),
          netAdjustmentAmount: Number(paymentAmount || 0),
          totalAmount: Number(paymentAmount || 0),
          currency: "INR",
        },
      });

      if (response.statusCode == 201 || response.statusCode == 200) {
        setPhase("done");
        setTimeout(() => {
          navigate("/payment/confirmation", {
            state: {
              supplierName,
              amountPaid: amountLabel,
              transactionId: response.requestId || `TXN-${Date.now()}`,
              invoiceNumber,
              utrNumber: response.data?.utr || `UTR-${Date.now()}`,
              paymentMethod: paymentOptionLabel,
              paymentOption: `${paymentOptionLabel} : ${selectedMethod.subtitle}`,
              paymentResponse: response.message,
              creationDate: createdOn,
              milestoneReferenceId:
                response.data?.milestoneReferenceId ||
                `POS${Date.now().toString(36).toUpperCase()}`,
              isSuccess: true,
              isOnline: true,
            },
            replace: true,
          });
        }, 1200);
        return;
      }

      setPhase("idle");
      dispatch(
        updateErrorDetails({
          title: "Failed",
          displayError: response.message || "Unable to complete online payment",
          success: false,
        }),
      );
    } catch (error: any) {
      setPhase("idle");
      dispatch(
        updateErrorDetails({
          title: "Failed",
          displayError:
            typeof error === "string"
              ? error
              : error?.message || "Unable to complete online payment",
          success: false,
        }),
      );
    }
  };

  return (
    <PageLayout
      title="Payment Option"
      isBottom={false}
      isLogo={false}
      onBack={() => navigate(-1)}
    >
      <div className="relative flex flex-col min-h-[calc(100vh-60px)] pb-36 px-4 pt-3">
        <div className="bg-[#fff] rounded-[16px] shadow-sm p-4 mb-4">
          <h2 className="text-base font-semibold text-gray-900 mb-3">
            Saved Payment Option
          </h2>
          <RadioGroup
            value={selectedMethodId}
            onValueChange={(value) => {
              setSelectedMethodId(value);
              setSelectedUpiApp(null);
            }}
            className="space-y-1"
          >
            {SAVED_METHODS.map((method) => (
              <label
                key={method.id}
                htmlFor={method.id}
                className="flex items-center gap-3 py-3 cursor-pointer border-b border-gray-100 last:border-b-0"
              >
                <MethodLogo type={method.logo} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">
                    {method.name}
                  </p>
                  <p className="text-xs text-gray-500 truncate">
                    {method.subtitle}
                  </p>
                </div>
                <RadioGroupItem
                  id={method.id}
                  value={method.id}
                  className="w-5 h-5 border-[#0E7077] text-[#0E7077]"
                />
              </label>
            ))}
          </RadioGroup>
        </div>

        <div className="bg-[#fff] rounded-[16px] shadow-sm p-4">
          <h2 className="text-base font-semibold text-gray-900 mb-3">
            UPI Payment
          </h2>
          <div className="flex gap-4 overflow-x-auto pb-1">
            {UPI_APPS.map((app) => {
              const isSelected = selectedUpiApp === app.id;
              return (
                <button
                  key={app.id}
                  type="button"
                  onClick={() => handleUpiAppClick(app.id)}
                  className="flex flex-col items-center gap-2 min-w-[64px]"
                >
                  <div
                    className={`w-12 h-12 rounded-full bg-white flex items-center justify-center overflow-hidden border border-gray-100 ${
                      isSelected
                        ? "ring-2 ring-[#0E7077] ring-offset-2"
                        : ""
                    }`}
                  >
                    <img
                      src={app.icon}
                      alt={app.label}
                      className="w-10 h-10 object-contain"
                    />
                  </div>
                  <span className="text-[11px] text-gray-700 text-center leading-tight">
                    {app.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="fixed bottom-0 left-0 right-0 z-50 bg-transparent px-5 pt-2 pb-3">
          <Button
            type="button"
            className="w-full bg-[#0E7077] hover:bg-[#0E7077] text-white font-semibold py-6 rounded-[10px]"
            onClick={handlePayNow}
            disabled={phase !== "idle"}
          >
            Pay Now : ₹ {amountLabel}/-
          </Button>
          <div className="flex items-center justify-center gap-6 mt-3">
            <img
              src={BHARAT_CONNECT_1}
              alt="Bharat Connect"
              className="h-7 w-auto"
            />
            <img src={POWERDBY_NPST_BLACK} alt="NPST" className="h-7 w-auto" />
          </div>
        </div>

        {phase !== "idle" && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/30 backdrop-blur-[2px]">
            {phase === "processing" ? (
              <div className="flex flex-col items-center gap-3">
                <div className="relative w-16 h-16">
                  <div className="absolute inset-0 rounded-full border-4 border-[#0E7077]/30 border-t-[#0E7077] animate-spin" />
                  <div className="absolute inset-2 rounded-full border-4 border-[#09A0DC]/30 border-b-[#09A0DC] animate-spin [animation-direction:reverse]" />
                </div>
              </div>
            ) : (
              <h2 className="text-3xl font-bold text-white drop-shadow-md">
                Payment Done!
              </h2>
            )}
          </div>
        )}
      </div>
    </PageLayout>
  );
}
