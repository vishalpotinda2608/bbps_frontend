
import React from "react";
import {
  Drawer,
  DrawerContent,
} from "../ui/drawer";

interface SupplierDetailsDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSaveSupplier: () => void;
}

const SupplierDetailsDrawer: React.FC<SupplierDetailsDrawerProps> = ({
  open,
  onOpenChange,
  onSaveSupplier,
}) => {
  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent className="px-4 py-6 ">
        <div className="flex flex-col divide-y max-h-[80vh] overflow-y-auto">
          <div className="text-xl font-semibold mb-4">Supplier Details</div>
          <div className="space-y-4">
            <div className="space-y-2">
              <div className="text-sm text-gray-600">Legal Business Name</div>
              <div className="font-medium">Proct & Gamb Industries</div>
            </div>
            <div className="space-y-2">
              <div className="text-sm text-gray-600">Brand Name</div>
              <div className="font-medium">P&G Industries</div>
            </div>
            <div className="space-y-2">
              <div className="text-sm text-gray-600">Contact Number</div>
              <div className="font-medium">+91-9123456789</div>
            </div>
            <div className="space-y-2">
              <div className="text-sm text-gray-600">Email-ID</div>
              <div className="font-medium">aboutus@pgindia.com</div>
            </div>
            <div className="space-y-2">
              <div className="text-sm text-gray-600">Line of Business</div>
              <div className="font-medium">FMCG</div>
            </div>
            <div className="space-y-2">
              <div className="text-sm text-gray-600">State</div>
              <div className="font-medium">Maharashtra</div>
            </div>
            <div className="space-y-2">
              <div className="text-sm text-gray-600">Pin Code</div>
              <div className="font-medium">201014</div>
            </div>
            <div className="space-y-2">
              <div className="text-sm text-gray-600">Status</div>
              <div className="font-medium">Active</div>
            </div>
          </div>
          <div className="flex gap-4 mt-8">
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              className="flex-1 h-12 rounded-lg border border-[#C8C8C9] text-[#8E9196] bg-white text-base font-medium"
            >
              Clear
            </button>
            <button
              type="button"
              onClick={onSaveSupplier}
              className="flex-1 h-12 rounded-lg bg-[#09A0DC] text-white text-base font-medium"
            >
              Save & Continue
            </button>
          </div>
        </div>
      </DrawerContent>
    </Drawer>
  );
};

export default SupplierDetailsDrawer;
