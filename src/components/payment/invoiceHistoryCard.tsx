const InvoiceHistoryCard = ({
  invoiceNumber,
  totalInvoiceValue,
  status,
  paymentDueDate,
  onClick,
}: {
  invoiceNumber: string;
  totalInvoiceValue: string;
  status: string;
  paymentDueDate: string;
  onClick: (invoiceNumber:string) => void;
}) => {
  return (
    <div
      className="bg-white rounded-lg mb-4 overflow-hidden shadow-md"
      onClick={() => onClick(invoiceNumber)}
    >
      <div className="p-4">
        <div className="flex justify-between mb-2">
          <div>
            <p className="text-sm text-gray-500">Invoice Number</p>
            <p className="font-semibold">{invoiceNumber}</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-500">Total Invoice Value</p>
            <p className="font-semibold">₹ {totalInvoiceValue}</p>
          </div>
        </div>
        <div className="flex justify-between mb-2">
          <div>
            <p className="text-sm text-gray-500">Status</p>
            <p className="font-semibold">{status}</p>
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