import { Card } from "../card";

const PoDashboardSkeleton = () => {
  return (
    <Card className="p-3 mt-2 h-[136px] rounded-[12px] bg-gray-100 animate-pulse">
      <div className="flex justify-end mr-3">
        <div className="h-[60px] w-[60px] bg-gray-300 rounded-md" />
      </div>
      <div className="mt-2 space-y-2">
        <div className="h-4 w-1/3 bg-gray-300 rounded" />
        <div className="h-3 w-1/2 bg-gray-300 rounded" />
      </div>
    </Card>
  );
};

export default PoDashboardSkeleton;
