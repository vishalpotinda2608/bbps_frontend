const InvoiceCardSkeleton = () => {
  return (
    <div className="bg-[#fff] rounded-lg mb-4 overflow-hidden shadow-md animate-pulse">
      <div className="p-4">
        <div className="mb-3">
          <div className="mb-3">
            <p className="text-sm text-gray-500">
              Supplier Name:{" "}
              <span className="inline-block h-4 bg-gray-300 rounded w-24 align-middle animate-pulse"></span>
            </p>
          </div>
        </div>

        <div className="flex justify-between mb-4">
          <div>
            <p className="text-sm text-gray-500">Invoice Number</p>
            <div className="h-4 bg-gray-300 rounded w-24"></div>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-500">Creation Date</p>
            <div className="h-4 bg-gray-300 rounded w-20 ml-auto"></div>
          </div>
        </div>

        <div className="flex justify-between mb-2">
          <div>
            <p className="text-sm text-gray-500">Payment Amount</p>
            <div className="h-4 bg-gray-300 rounded w-20"></div>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-500">Due Date</p>
            <div className="h-4 bg-gray-300 rounded w-20 ml-auto"></div>
          </div>
        </div>

        {/* Optional status skeleton */}
        {/* 
        <div className="flex items-center mt-3">
          <p className="text-sm text-gray-500 mr-2">Status:</p>
          <div className="h-4 w-16 bg-gray-300 rounded"></div>
        </div>
        */}
      </div>
    </div>
  );
};

export default InvoiceCardSkeleton;
