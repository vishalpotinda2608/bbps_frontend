const PaymentHistorySkeleton = () => {
    return (
        <div>
      <div className="p-6 py-4">
        {/* Company Name */}
        <div className="text-center mb-4">
          <div className="h-5 w-1/3 mx-auto bg-gray-200 rounded animate-pulse mb-2"></div>
          <div className="h-4 w-1/4 mx-auto bg-gray-200 rounded animate-pulse mb-1"></div>
          <div className="flex justify-center items-center gap-2">
            <div className="h-4 w-24 bg-gray-200 rounded animate-pulse"></div>
            <div className="h-4 w-4 bg-gray-200 rounded-full animate-pulse"></div>
          </div>
        </div>

        {/* Details Grid Skeleton */}
        <div className="space-y-3">
          {Array.from({ length: 9 }).map((_, i) => (
            <div key={i}>
              <div className="flex justify-between items-center py-1">
                <div className="h-3 w-1/3 bg-gray-200 rounded animate-pulse"></div>
                <div className="h-3 w-1/3 bg-gray-200 rounded animate-pulse"></div>
              </div>
              <hr />
            </div>
          ))}
        </div>
      </div>

      {/* Fixed Bottom Buttons */}
      <div className="flex fixed bottom-0 left-0 gap-4 px-5 py-2 bg-white border border-white justify-center w-full">
        <div className="h-10 w-1/2 bg-gray-200 rounded animate-pulse"></div>
        <div className="h-10 w-1/2 bg-gray-200 rounded animate-pulse"></div>
      </div>
    </div>
    )
}

export default PaymentHistorySkeleton