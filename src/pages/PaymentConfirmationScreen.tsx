import React from "react";
import { CheckCircle, XCircle } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import PageLayout from "@/components/PageLayout";

export default function PaymentStatusPage() {
  //   const {
  //     supplierName = "Supplier Pvt Ltd",
  //     amount = "15,000.00",
  //     creationDate = "June 01, 2025",
  //     transactionId = "TXN123456789",
  //     invoiceNumber = "INV001",
  //     paymentDate = "Jun 01, 09:46 AM",
  //     paymentMethod = "Online Transfer",
  //     failureReason = "Insufficient funds",
  //   }

  const location = useLocation();

  const navigate = useNavigate();

  const {
    supplierName,
    amountPaid,
    transactionId,
    invoiceNumber,
    paymentMethod,
    paymentResponse,
    creationDate,
    isSuccess,
  } = location.state || {};

  const today = new Date();
  const day = String(today.getDate()).padStart(2, "0");
  const month = String(today.getMonth() + 1).padStart(2, "0"); // Months are 0-based
  const year = today.getFullYear();

  const paymentDate = `${year}-${month}-${day}`;

  const handleClick = () => {
    navigate("/payment");
  };

  return (
    <PageLayout
      title="Payment"
      isBottom={false}
      isLogo={false}
      onBack={() => navigate("/payment")}
    >
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-50">
        {/* Mobile Main Content */}
        <div className="px-4 py-3 pb-24">
          {/* Mobile Status Animation */}
          <div className="text-center mb-2">
            <div className="mb-2 relative">
              <div
                className={`w-20 h-20 ${
                  isSuccess ? "bg-green-100" : "bg-red-100"
                } rounded-full flex items-center justify-center mx-auto relative`}
              >
                <div
                  className={`w-16 h-16 ${
                    isSuccess ? "bg-green-200" : "bg-red-200"
                  } rounded-full flex items-center justify-center`}
                >
                  {isSuccess ? (
                    <CheckCircle className="w-10 h-10 text-green-600" />
                  ) : (
                    <XCircle className="w-10 h-10 text-red-600" />
                  )}
                </div>
              </div>
              {/* Mobile animated ring */}
              <div
                className={`absolute inset-0 w-20 h-20 border-2 ${
                  isSuccess ? "border-green-300" : "border-red-300"
                } rounded-full mx-auto opacity-20 animate-ping`}
              ></div>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              {isSuccess ? "Payment Successful!" : "Payment Failed!"}
            </h2>
            <p className="text-gray-600">
              {isSuccess
                ? "Transaction completed successfully"
                : "Transaction could not be processed"}
            </p>
          </div>

          {/* Mobile Payment Details Card */}
          <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden mb-6">
            {/* Mobile Card Header */}
            <div className="bg-[var(--color-primary)] px-4 py-3">
              <div className="flex items-center justify-between">
                <h3 className="text-white font-medium">Transaction Details</h3>
                <div
                  className={`px-2 py-1 rounded-full ${
                    isSuccess
                      ? "bg-green-100 border border-green-200"
                      : "bg-red-100 border border-red-200"
                  }`}
                >
                  <span
                    className={`text-xs font-semibold ${
                      isSuccess ? "text-green-800" : "text-red-800"
                    }`}
                  >
                    {isSuccess ? "COMPLETED" : "FAILED"}
                  </span>
                </div>
              </div>
            </div>

            {/* Mobile Card Content */}
            <div className="p-4">
              {/* Amount Section */}
              <div className="text-center mb-4">
                <h3 className="text-lg font-bold text-gray-900 mb-1">
                  {supplierName}
                </h3>
                <div className="text-3xl font-bold text-gray-900 mb-2">
                  ₹ {amountPaid}
                </div>
                <div className="text-sm text-gray-500 mb-3">{creationDate}</div>
                <div
                  className={`inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold ${
                    isSuccess
                      ? "bg-green-100 text-green-800 border border-green-200"
                      : "bg-red-100 text-red-800 border border-red-200"
                  }`}
                >
                  <div
                    className={`w-1.5 h-1.5 ${
                      isSuccess ? "bg-green-500" : "bg-red-500"
                    } rounded-full mr-2`}
                  ></div>
                  {isSuccess ? "PAYMENT CONFIRMED" : "PAYMENT FAILED"}
                </div>
              </div>

              {/* Mobile Details List */}
              <div className="space-y-2">
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <span className="text-gray-600 text-sm font-medium">
                    Transaction ID
                  </span>
                  <span className="font-mono text-sm font-semibold text-gray-900">
                    {transactionId}
                  </span>
                </div>

                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <span className="text-gray-600 text-sm font-medium">
                    Invoice Number
                  </span>
                  <span className="font-semibold text-gray-900 text-sm">
                    {invoiceNumber}
                  </span>
                </div>

                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <span className="text-gray-600 text-sm font-medium">
                    {isSuccess ? "Payment Date" : "Attempt Date"}
                  </span>
                  <span className="font-semibold text-gray-900 text-sm">
                    {paymentDate}
                  </span>
                </div>

                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <span className="text-gray-600 text-sm font-medium">
                    Payment Method
                  </span>
                  <span
                    // className={`font-semibold text-sm ${
                    //   isSuccess ? "text-blue-600" : "text-gray-900"
                    // }`}
                    className={`font-semibold text-sm`}
                  >
                    {paymentMethod}
                  </span>
                </div>

                {/* Failure Reason - only shown for failed payments */}
                {!isSuccess && (
                  <div className="flex justify-between items-start py-2">
                    <span className="text-gray-600 text-sm font-medium">
                      Failure Reason
                    </span>
                    <span className="font-semibold text-red-600 text-sm text-right flex-1 ml-2">
                      {paymentResponse}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Bottom Navigation */}
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-4 safe-area-bottom">
          <button
            className="w-full bg-[#09A0DC] active:scale-95 text-white font-semibold py-4 px-6 rounded-lg transition-all duration-150 shadow-lg"
            onClick={handleClick}
          >
            {/* {isSuccess ? "Make Another Payment" : "Try Again"} */}
            Done
          </button>
        </div>
      </div>
    </PageLayout>
  );
}
