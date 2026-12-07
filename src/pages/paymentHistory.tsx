import PageLayout from "@/components/PageLayout";
import paymentService from "@/services/paymentService";
import { useQuery } from "@tanstack/react-query";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, CheckCircle, FileSearch } from "lucide-react";
import { Button } from "@/components/ui/button";
import PaymentHistorySkeleton from "@/components/payment/PaymentHistorySkeleton";
import {
  BHARAT_CONNECT_1,
  POWERDBY_NPST_BLACK,
} from "@/constants/images";

const PaymentHistory = () => {
  const { invoiceNumber } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { paymentStatus, buyerId } = location.state || {};

  const { data, isPending } = useQuery({
    queryKey: ["payment" + invoiceNumber],
    queryFn: ({ signal }) =>
      paymentService.getInvoiceHistoryDetails(invoiceNumber, buyerId),
  });

  console.log(data);

  if (data?.statusCode == 404) {
    return (
      <PageLayout
      title="Transaction Summary"
      isBottom={false}
      onBack={() => navigate("/payment")}
    >
      <div className="flex flex-col items-center justify-center text-center px-4 py-16">

        {/* Icon */}
        <div className="flex items-center justify-center w-20 h-20 rounded-full bg-red-50 text-red-500 mb-6">
          <FileSearch size={40} />
        </div>

        {/* Title */}
        <h1 className="text-2xl font-semibold text-gray-900 mb-2">
          Invoice Not Found
        </h1>

        {/* Description */}
        <p className="text-[#fff] max-w-md mb-8">
          We couldn’t find an invoice for this payment.  
        </p>

        {/* Actions */}
        <div className="flex gap-4 flex-wrap justify-center">
          <Button
            onClick={() => navigate("/payment")}
                variant="outline"
                size="lg"
                className="flex-1 text-[#0E7077] hover:text-[#0E7077] border-[#0E7077] bg-transparent hover:bg-transparent"          >
            <ArrowLeft size={18} />
            Go Back
          </Button>

        </div>
      </div>
    </PageLayout>
    );
  }

  const handleShare = () => {
    if (navigator.share) {
      navigator
        .share({
          title: "Invoice Details",
          text: "Check out this invoice",
          url: window.location.href,
        })
        .then(() => console.log("Shared successfully"))
        .catch((error) => console.error("Error sharing", error));
    } else {
      alert("Sharing is not supported on this browser.");
    }
  };

  return (
    <div className="h-screen">
      <PageLayout
        title="Transaction Summary"
        isBottom={false}
        onBack={() => navigate("/payment")}
      >
        {isPending ? (
          <PaymentHistorySkeleton />
        ) : (
          <div className="">
            <div className="p-6 py-4 bg-[#fff] rounded-[10px] m-3 mb-28">
              {/* Company Name */}
              <div className="text-center ">
                <h2 className="text-xl font-medium text-gray-900 mb-2">
                  {data?.data?.supplierName || "-"}
                </h2>
                <div className="text-sm text-gray-600 mb-1">
                  Invoice Number:{" "}
                  <span className="font-medium">{invoiceNumber}</span>
                </div>
                <div className="flex items-center justify-center">
                  <span className="text-sm text-gray-600">
                    Payment Status:{" "}
                  </span>
                  <span className="text-green-600 font-medium text-sm ml-1">
                    {paymentStatus}
                  </span>
                  <CheckCircle className="w-4 h-4 text-green-600 ml-1" />
                </div>
              </div>
              {/* Details Grid */}
              <div className="space-y-2">
                {/* <div className="flex justify-between items-center py-1">
                  <span className="text-gray-600 text-sm">Transaction ID</span>
                  <span className="text-gray-900 font-medium text-sm">
                    {data?.data?.transactionId || "-"}
                  </span>
                </div> */}
                {/* <div className="flex justify-between items-start py-2">
                  <span className="text-gray-600 text-sm flex-shrink-0 w-32">
                    Transaction ID
                  </span>
                  <span className="text-gray-900 font-medium text-sm text-right break-all">
                    {data?.data?.transactionId || "-"}
                  </span>
                </div> */}

                <div className="flex justify-between items-center py-2">
                  <span className="text-gray-600 text-sm flex-shrink-0 w-32">
                    Transaction ID
                  </span>
                  <span className="text-gray-900 font-medium text-sm text-right break-all">
                    {data?.data?.transactionId || "-"}
                  </span>
                </div>

                <hr></hr>

                <div className="flex justify-between items-center py-1">
                  <span className="text-gray-600 text-sm">
                    Milestone Reference ID
                  </span>
                  <span className="text-gray-900 font-medium text-sm">
                    {data?.data?.milestoneReferenceID || "-"}
                  </span>
                </div>

                <hr></hr>

                <div className="flex justify-between items-center py-1">
                  <span className="text-gray-600 text-sm">Invoice Date</span>
                  <span className="text-gray-900 font-medium text-sm">
                    {data?.data?.invoiceDate || "-"}
                  </span>
                </div>

                <hr></hr>

                <div className="flex justify-between items-center py-1">
                  <span className="text-gray-600 text-sm">Invoice Status</span>
                  <div className="flex items-center">
                    <span className="text-green-600 font-medium text-sm">
                      {data?.data?.invoiceStatus || "-"}
                    </span>
                    <CheckCircle className="w-4 h-4 text-green-600 ml-1" />
                  </div>
                </div>

                <hr></hr>

                <div className="flex justify-between items-center py-1">
                  <span className="text-gray-600 text-sm">Due Date</span>
                  <span className="text-gray-900 font-medium text-sm">
                    {data?.data?.dueDate || "-"}
                  </span>
                </div>

                <hr></hr>

                <div className="flex justify-between items-center py-1">
                  <span className="text-gray-600 text-sm">
                    Purchase Order ID
                  </span>
                  <span className="text-gray-900 font-medium text-sm">
                    {data?.data?.purchaseOrderId || "-"}
                  </span>
                </div>

                <hr></hr>

                <div className="flex justify-between items-center py-1">
                  <span className="text-gray-600 text-sm">PO Date</span>
                  <span className="text-gray-900 font-medium text-sm">
                    {data?.data?.poDate || "-"}
                  </span>
                </div>

                {/* <hr></hr> */}

                <div className="border-t border-gray-200 pt-2">
                  <div className="flex justify-between items-center py-1">
                    <span className="text-gray-600 text-sm">Payment Date</span>
                    <span className="text-gray-900 font-medium text-sm">
                      {data?.data?.paymentDate || "-"}
                    </span>
                  </div>

                  <div className="flex justify-between items-center py-2">
                    <span className="text-gray-600 text-sm">
                      Total Invoice Amount
                    </span>
                    <span className="text-gray-900 font-medium text-sm">
                      ₹{" "}
                      {Number(data?.data?.totalInvoiceAmount || "-").toFixed(2)}
                    </span>
                  </div>

                  <div className="flex justify-between items-center py-2">
                    <span className="text-gray-600 text-sm">Paid Amount</span>
                    <span className="text-gray-900 font-medium text-sm">
                      ₹ {Number(data?.data?.paidAmount || "-").toFixed(2)}
                    </span>
                  </div>
                </div>

                <hr></hr>
              </div>
            </div>
            <div className="flex z-50 flex-col fixed bottom-0 left-0 right-0 px-5 py-2 bg-transparent">
              <div className="flex gap-4 w-full justify-center">
                <Button
                  type="button"
                  variant="outline"
                  size="lg"
                  className="flex-1 text-[#0E7077] border-[#0E7077] bg-transparent"
                  onClick={handleShare}
                >
                  Share
                </Button>
                <Button
                  type="button"
                  size="lg"
                  className="flex-1 bg-[#0E7077] hover:bg-[#0E7077] text-white font-semibold"
                  onClick={() => navigate("/support")}
                >
                  Raise a Complaint
                </Button>
              </div>
              <div className="flex items-center justify-center gap-6 mt-2">
                <img
                  src={BHARAT_CONNECT_1}
                  alt="Bharat Connect"
                  className="h-7 w-auto"
                />
                <img
                  src={POWERDBY_NPST_BLACK}
                  alt="NPST"
                  className="h-7 w-auto"
                />
              </div>
            </div>
          </div>
        )}
      </PageLayout>
    </div>
  );
};

export default PaymentHistory;
