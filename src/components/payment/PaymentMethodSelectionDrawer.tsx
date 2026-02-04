import {
  Drawer,
  DrawerContent,
  DrawerHandle,
  DrawerOverlay,
  DrawerPortal,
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
    <Drawer
      open={drawerState}
      onOpenChange={onOpenChange}
      // onClose={handleCose}
    >
      <DrawerPortal>
        <DrawerOverlay />
        <DrawerHandle />
        <DrawerContent className="max-h-[90vh] pb-4">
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
            value={selectedPaymentMethod}
            onValueChange={(valu) => setSelectedPaymentMethod(valu)}
          >
            <div className="space-y-4">
              <div className="mb-[4rem] space-y-4 px-6">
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
              {/* <div className="mt-[6rem]"> */}
              <div className="flex z-4 fixed bottom-0 left-0 gap-4 px-5 py-2 self-center bg-[#fff] justify-center w-full">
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
                  type="submit"
                  size="lg"
                  className="flex-1 bg-[#0E7077] hover:bg-[#0E7077] text-white font-semibold"
                  // disabled={error.length > 0 && notShowSubm}
                  onClick={handleNext}
                >
                  Next
                </Button>
              {/* </div> */}
              </div>
            </div>
          </RadioGroup>
        </DrawerContent>
      </DrawerPortal>
    </Drawer>
  );
};

export default PaymentMethodSelectionDrawer;
