const InvoiceHistoryCardSkeleton = () => {
  return (
    <div className="bg-white rounded-lg mb-4 overflow-hidden shadow-md animate-pulse">
      <div className="p-4">
        {/* Invoice Number & Total Value */}
        <div className="flex justify-between mb-4">
          <div>
            <p className="text-sm text-gray-500">Invoice Number</p>
            <div className="h-4 bg-gray-300 rounded w-24"></div>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-500">Total Invoice Value</p>
            <div className="h-4 bg-gray-300 rounded w-28 ml-auto"></div>
          </div>
        </div>

        {/* Status & Payment Due Date */}
        <div className="flex justify-between mb-2">
          <div>
            <p className="text-sm text-gray-500">Status</p>
            <div className="h-4 bg-gray-300 rounded w-20"></div>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-500">Payment Date</p>
            <div className="h-4 bg-gray-300 rounded w-24 ml-auto"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InvoiceHistoryCardSkeleton;