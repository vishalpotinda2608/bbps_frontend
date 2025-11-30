import { Card } from "../card";

const ListSupplierSkeleton = () => {
  return (
    <>
      {[0, 1, 2].map((id) => {
        return (
          <Card
            key={id}
            className="mb-3 animate-pulse border border-gray-200 bg-[#fff] rounded-[12px] shadow-sm"
          >
            <div className="p-4">
              <div className="grid grid-cols-2 gap-y-4 mt-2">
                <div className="h-4 bg-gray-300 rounded w-3/4"></div>
                <div className="h-4 bg-gray-300 rounded w-3/4"></div>
              </div>

              <div className="grid grid-cols-2 gap-y-4 mt-2">
                <div className="h-4 bg-gray-300 rounded w-2/3"></div>
                <div className="h-4 bg-gray-300 rounded w-2/3"></div>
              </div>

              <div className="grid grid-cols-2 gap-y-4 mt-2 mb-2">
                <div className="h-4 bg-gray-300 rounded w-3/4"></div>
                <div className="h-4 bg-gray-300 rounded w-3/4"></div>
              </div>
              
            </div>
          </Card>
        );
      })}
    </>
  );
};

export default ListSupplierSkeleton;
