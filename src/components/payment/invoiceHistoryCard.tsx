import { CheckCircle, Clock, AlertCircle } from "lucide-react";

const InvoiceHistoryCard = ({
  invoiceNumber,
  totalInvoiceValue,
  status,
  paymentDueDate,
  transactionId,
  onClick,
}: {
  invoiceNumber: string;
  totalInvoiceValue: string;
  status: string;
  paymentDueDate: string;
  transactionId: string;
  onClick: (invoiceNumber: string) => void;
}) => {
  return (
    <div
      className="bg-[#fff] rounded-[12px] mb-4 overflow-hidden shadow-md"
      onClick={() => onClick(invoiceNumber)}
    >
      <div className="p-4">
        {/* <div className="mb-3">
          <span className="text-sm text-gray-500">Transaction ID: </span>
          <span className="font-semibold text-black text-sm break-words">
            {transactionId}
          </span>
        </div> */}
        {/* <div className="mb-3">
          <p className="text-sm text-gray-500 inline">Transaction ID: </p>
          <p className="font-semibold text-black text-sm inline break-words">
            {transactionId}
          </p>
        </div> */}
        {/* <div className="mb-3">
          <p className="text-sm text-gray-500">
            Transaction ID:{" "}
            <span className="font-semibold text-black break-words">
              {transactionId}
            </span>
          </p>
        </div> */}
        {/* <div className="mb-3 flex flex-wrap">
          <span className="text-sm text-gray-500">Transaction ID:&nbsp;</span>
          <span className="font-semibold text-black text-sm break-all flex-1">
            {transactionId}
          </span>
        </div> */}
        <div className="mb-3 flex items-center">
          <span className="text-sm text-gray-500 flex-shrink-0 self-start pt-0.5">
            Transaction ID:&nbsp;
          </span>
          <span className="font-semibold text-black text-sm break-all flex-1">
            {transactionId}
          </span>
        </div>
        <div className="flex justify-between mb-2">
          <div>
            <p className="text-sm text-gray-500">Invoice Number</p>
            <p className="font-semibold">{invoiceNumber}</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-500">Total Invoice Value</p>
            <p className="font-semibold">
              ₹ {Number(totalInvoiceValue).toFixed(2)}
            </p>
          </div>
        </div>
        <div className="flex justify-between mb-2">
          <div>
            <p className="text-sm text-gray-500">Status</p>
            {status == "Successful" ? (
              <div className="inline-flex items-center mt-1 rounded-full">
                <CheckCircle className="w-4 h-4 text-green-600 mr-1.5" />
                <span className="text-green-600 font-medium text-sm">
                  Successful
                </span>
              </div>
            ) : status == "Pending" ? (
              <div className="inline-flex items-center mt-1 rounded-full">
                <Clock className="w-4 h-4 text-yellow-600 mr-1.5" />
                <span className="text-yellow-600 font-medium text-sm">
                  Pending
                </span>
              </div>
            ) : (
              <div className="inline-flex items-center mt-1 rounded-full">
                <AlertCircle className="w-4 h-4 text-red-600 mr-1.5" />
                <span className="text-red-600 font-medium text-sm">
                  Cancelled
                </span>
              </div>
            )}
            {/* <p className="font-semibold">{status}</p> */}
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-500">Payment Date</p>
            <p className="font-semibold">{paymentDueDate}</p>
          </div>
        </div>
        {/* <div className="flex items-center mt-2">
          <p className="text-sm text-gray-500 mr-2">Status:</p>
          <div className="flex items-center">
            <img className="mr-1" src={handleIconColor(status).icon} />
            <span style={{ color: handleIconColor(status).color }}>
              {status}
            </span>
          </div>
        </div> */}
      </div>
    </div>
  );
};

export default InvoiceHistoryCard;
