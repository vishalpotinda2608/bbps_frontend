const PaymentMethodSelectionSkeleton = () => {
  return (
    <div className="px-6 py-8 animate-pulse">
      {/* Company Name */}
      <div className="text-center mb-6">
        <div className="h-4 w-32 bg-gray-300 rounded mx-auto" />
      </div>

      {/* Amount Section */}
      <div className="text-center mb-6">
        <div className="h-3 w-24 bg-gray-200 rounded mx-auto mb-2" />
        <div className="h-6 w-28 bg-gray-300 rounded mx-auto" />
      </div>

      {/* Creation Date */}
      <div className="text-center mb-4">
        <div className="h-3 w-36 bg-gray-200 rounded mx-auto" />
      </div>

      {/* PO Status */}
      <div className="flex items-center justify-center mb-8 space-x-2">
        <div className="h-5 w-5 bg-gray-300 rounded-full" />
        <div className="h-4 w-24 bg-gray-300 rounded" />
      </div>

      {/* Details Section */}
      <div className="space-y-4 mb-8">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="flex justify-between items-center">
            <div className="h-3 w-24 bg-gray-200 rounded" />
            <div className="h-4 w-32 bg-gray-300 rounded" />
          </div>
        ))}
      </div>

      {/* Submit Button Skeleton */}
      <div className="flex z-4 pb-2 fixed bottom-0 left-0 self-center bg-white border border-white justify-center w-full">
        <div className="bg-gray-300 rounded-[8px] w-[90%] mt-4 py-6" />
      </div>
    </div>
  );
};

export default PaymentMethodSelectionSkeleton;
