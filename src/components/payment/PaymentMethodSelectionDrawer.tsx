import {
  Drawer,
  DrawerContent,
  DrawerTitle,
} from "../ui/drawer";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Button } from "@/components/ui/button";

const PaymentMethodSelectionDrawer = ({
  drawerState,
  selectedPaymentMethod,
  setSelectedPaymentMethod,
  onOpenChange,
  handleNext
}: {
  drawerState: boolean;
  selectedPaymentMethod: string;
  setSelectedPaymentMethod: (selectedValu: string) => void;
  onOpenChange : () => void;
  handleNext: () => void
}) => {
  return (
    <Drawer open={drawerState} onOpenChange={onOpenChange}>
      <DrawerContent className="max-h-[90vh]">
        <DrawerTitle></DrawerTitle>
        <div className="mb-6 px-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-1">
            Payment Method
          </h2>
          <p className="text-sm text-gray-500">
            Please select the payment method to pay amount
          </p>
        </div>
        <RadioGroup
          value={selectedPaymentMethod || undefined}
          onValueChange={(valu) => setSelectedPaymentMethod(valu)}
        >
          <div className="space-y-4 px-6 pb-4">
            <div className="flex items-center space-x-3">
              <RadioGroupItem
                id="onPayment"
                value="On Payment"
                className="w-5 h-5"
              />
              <label
                htmlFor="onPayment"
                className="text-base text-gray-500 font-medium cursor-pointer"
              >
                Online Payment
              </label>
            </div>
            <div className="flex items-center space-x-3">
              <RadioGroupItem
                id="offPayment"
                value="Off Payment"
                className="w-5 h-5"
              />
              <label
                htmlFor="offPayment"
                className="text-base text-gray-900 font-medium cursor-pointer"
              >
                Offline Payment
              </label>
            </div>
          </div>
          <div className="flex z-50 sticky bottom-0 left-0 gap-4 px-5 py-3 bg-[#fff] justify-center w-full border-t">
            <Button
              type="button"
              variant="outline"
              size="lg"
              className="flex-1 text-[#0E7077] border-[#0E7077] bg-transparent"
              onClick={onOpenChange}
            >
              Cancel
            </Button>
            <Button
              type="button"
              size="lg"
              className="flex-1 bg-[#0E7077] hover:bg-[#0E7077] text-white font-semibold"
              onClick={handleNext}
            >
              Next
            </Button>
          </div>
        </RadioGroup>
      </DrawerContent>
    </Drawer>
  );
};

export default PaymentMethodSelectionDrawer;
