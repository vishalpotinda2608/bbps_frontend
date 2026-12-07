import React from "react";
import { CheckCircle, XCircle } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import PageLayout from "@/components/PageLayout";
import { Button } from "@/components/ui/button";
import {
  BHARAT_CONNECT_1,
  POWERDBY_NPST_BLACK,
} from "@/constants/images";

export default function PaymentStatusPage() {
  const location = useLocation();
  const navigate = useNavigate();

  const {
    supplierName,
    amountPaid,
    transactionId,
    invoiceNumber,
    paymentMethod,
    paymentOption,
    paymentResponse,
    creationDate,
    isSuccess,
    utrNumber,
    milestoneReferenceId,
    isOnline,
  } = location.state || {};

  const today = new Date();
  const day = String(today.getDate()).padStart(2, "0");
  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  const paymentDateLabel = `${today.getDate()} ${monthNames[today.getMonth()]} ${today.getFullYear()}`;
  const paymentDateShort = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${day}`;

  const handleShare = () => {
    if (navigator.share) {
      navigator
        .share({
          title: "Payment Successful",
          text: `Payment of ₹ ${amountPaid} to ${supplierName} was successful. Invoice: ${invoiceNumber}`,
          url: window.location.href,
        })
        .catch(() => undefined);
    } else {
      alert("Sharing is not supported on this browser.");
    }
  };

  const handleComplaint = () => {
    navigate("/support");
  };

  const detailRows = [
    { label: "Invoice Detail", value: invoiceNumber || "-" },
    {
      label: "Payment Date",
      value: isOnline ? paymentDateLabel : paymentDateShort,
    },
    {
      label: "Payment Option",
      value: paymentOption || paymentMethod || "-",
    },
    { label: "Transaction ID", value: transactionId || utrNumber || "-" },
    {
      label: "Milestone Reference ID",
      value: milestoneReferenceId || "-",
    },
    {
      label: "Total Invoice Amount",
      value: `₹ ${amountPaid || "0.00"}`,
    },
    {
      label: "Payment Method",
      value: isOnline ? "Online" : paymentMethod || "-",
    },
  ];

  return (
    <PageLayout
      title={isSuccess ? "Transaction Summary" : "Payment"}
      isBottom={false}
      isLogo={false}
      isHeader={true}
      onBack={() => navigate("/payment")}
    >
      <div className="min-h-[calc(100vh-60px)] relative pb-36">
        {isSuccess && (
          <div className="mx-4 mt-3 mb-2 rounded-[12px] bg-[#1B3A3F]/85 text-white px-4 py-3 flex items-start gap-3">
            <CheckCircle className="w-5 h-5 text-green-400 shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-sm leading-tight">Done</p>
              <p className="text-xs text-white/90">Payment Successful.</p>
            </div>
          </div>
        )}

        <div className="px-4 pt-2">
          <div className="bg-[#fff] rounded-[16px] shadow-lg overflow-hidden mb-4">
            <div className="p-5">
              <div className="flex items-center gap-3 mb-4">
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${
                    isSuccess ? "bg-green-100" : "bg-red-100"
                  }`}
                >
                  {isSuccess ? (
                    <CheckCircle className="w-7 h-7 text-green-600" />
                  ) : (
                    <XCircle className="w-7 h-7 text-red-600" />
                  )}
                </div>
                <div>
                  <h2 className="text-lg font-bold text-gray-900">
                    {isSuccess ? "Payment Successful" : "Payment Failed"}
                  </h2>
                  <p className="text-sm text-gray-600">
                    To : {supplierName || "-"}
                  </p>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-4 mb-4 text-center">
                <p className="text-sm text-gray-500 mb-1">Paid Amount</p>
                <p className="text-3xl font-bold text-gray-900">
                  ₹ {amountPaid || "0.00"}
                </p>
                {creationDate ? (
                  <p className="text-xs text-gray-400 mt-1">{creationDate}</p>
                ) : null}
              </div>

              <h3 className="text-sm font-semibold text-gray-900 mb-2">
                Payment Details
              </h3>
              <div className="space-y-3">
                {detailRows.map((row) => (
                  <div
                    key={row.label}
                    className="flex justify-between items-start gap-3"
                  >
                    <span className="text-sm text-gray-500 shrink-0">
                      {row.label}
                    </span>
                    <span className="text-sm font-semibold text-gray-900 text-right break-all">
                      {row.value}
                    </span>
                  </div>
                ))}

                {!isSuccess && (
                  <div className="flex justify-between items-start gap-3">
                    <span className="text-sm text-gray-500 shrink-0">
                      Failure Reason
                    </span>
                    <span className="text-sm font-semibold text-red-600 text-right">
                      {paymentResponse || "-"}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="fixed bottom-0 left-0 right-0 z-50 bg-transparent px-5 pt-2 pb-3">
          {isSuccess ? (
            <div className="flex gap-3">
              <Button
                type="button"
                variant="outline"
                size="lg"
                className="flex-1 text-[#0E7077] border-[#0E7077] bg-transparent hover:bg-transparent"
                onClick={handleShare}
              >
                Share
              </Button>
              <Button
                type="button"
                size="lg"
                className="flex-1 bg-[#0E7077] hover:bg-[#0E7077] text-white font-semibold"
                onClick={handleComplaint}
              >
                Raise a Complaint
              </Button>
            </div>
          ) : (
            <Button
              className="w-full bg-[#0E7077] hover:bg-[#0E7077] text-white font-semibold py-4"
              onClick={() => navigate("/payment")}
            >
              Done
            </Button>
          )}
          <div className="flex items-center justify-center gap-6 mt-3">
            <img
              src={BHARAT_CONNECT_1}
              alt="Bharat Connect"
              className="h-7 w-auto"
            />
            <img src={POWERDBY_NPST_BLACK} alt="NPST" className="h-7 w-auto" />
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
