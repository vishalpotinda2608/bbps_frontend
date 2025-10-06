const InvoiceCard = ({
  supplierName,
  invoiceNumber,
  creationDate,
  dueDate,
  paymentAmount,
  onClick,
}: {
  supplierName: string;
  invoiceNumber: string;
  creationDate: string;
  dueDate: string;
  paymentAmount: string;
  onClick: (invoiceNumber:string) => void;
}) => {
  return (
    <div
      className="bg-[#fff] rounded-lg mb-4 overflow-hidden shadow-md "
      onClick={() => onClick(invoiceNumber)}
    >
      <div className="p-4">
        <div>
          <p className="text-sm text-gray-500">
            Supplier Name: {<span className="font-semibold text-black">{supplierName}</span>}
          </p>
        </div>
        <div className="flex justify-between mb-2">
          <div>
            <p className="text-sm text-gray-500">Invoice Number</p>
            <p className="font-semibold">{invoiceNumber}</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-500">Creation Date</p>
            <p className="font-semibold">{creationDate}</p>
          </div>
        </div>
        <div className="flex justify-between mb-2">
          <div>
            <p className="text-sm text-gray-500">Payment Amount</p>
            <p className="font-semibold">₹ {Number(paymentAmount).toFixed(2)}</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-500">Due Date</p>
            <p className="font-semibold">{dueDate}</p>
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

export default InvoiceCard;
