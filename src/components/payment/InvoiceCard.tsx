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
  onClick: (invoiceNumber: string) => void;
}) => {
  // return (
  //   <div
  //     className="bg-[#fff] rounded-[12px] shadow-md "
  //     onClick={() => onClick(invoiceNumber)}
  //   >
  //     <div className="p-4">
  //       <div>
  //         <p className="text-sm text-gray-500">
  //           Supplier Name:{" "}
  //           {<span className="font-semibold text-black">{supplierName}</span>}
  //         </p>
  //       </div>
  //       <div className="flex justify-between mb-2">
  //         <div>
  //           <p className="text-sm text-gray-500">Invoice Number</p>
  //           <p className="font-semibold">{invoiceNumber}</p>
  //         </div>
  //         <div className="text-right">
  //           <p className="text-sm text-gray-500">Creation Date</p>
  //           <p className="font-semibold">{creationDate}</p>
  //         </div>
  //       </div>
  //       <div className="flex justify-between mb-2">
  //         <div>
  //           <p className="text-sm text-gray-500">Payment Amount</p>
  //           <p className="font-semibold">
  //             ₹ {Number(paymentAmount).toFixed(2)}
  //           </p>
  //         </div>
  //         <div className="text-right">
  //           <p className="text-sm text-gray-500">Due Date</p>
  //           <p className="font-semibold">{dueDate}</p>
  //         </div>
  //       </div>
  //       {/* <div className="flex items-center mt-2">
  //         <p className="text-sm text-gray-500 mr-2">Status:</p>
  //         <div className="flex items-center">
  //           <img className="mr-1" src={handleIconColor(status).icon} />
  //           <span style={{ color: handleIconColor(status).color }}>
  //             {status}
  //           </span>
  //         </div>
  //       </div> */}
  //     </div>
  //   </div>
  // );

  return (
    <div
      key={invoiceNumber}
      className="bg-[#fff] rounded-2xl p-5 mb-4 shadow-sm cursor-pointer"
      onClick={() => onClick?.(invoiceNumber)}
    >
      <h3 className="font-semibold text-[#042A2F] text-base mb-1">
        {supplierName}
      </h3>
      <p className="text-gray-500 text-sm pb-4 border-b border-gray-200">
        Invoice No. : <span className="text-[#042A2F] font-semibold">{invoiceNumber}</span>
      </p>

      <div className="grid grid-cols-2 gap-8 mt-2">
        <div>
          <p className="text-gray-500 text-sm mb-1">Creation Date</p>
          <p className="text-gray-900 text-md font-medium">{creationDate}</p>
        </div>
        <div>
          <p className="text-gray-500 text-sm mb-1">Payment Amount</p>
          <p className="text-gray-900 text-md font-medium">
            ₹ {Number(paymentAmount).toFixed(2)}/-
          </p>
        </div>
      </div>

      <div className="mt-4">
        <p className="text-gray-500 text-sm mb-1">Payment Due Date</p>
        <p className="text-gray-900 text-md font-medium">{dueDate}</p>
      </div>
    </div>
  );
};

export default InvoiceCard;
