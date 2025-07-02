import {
  Drawer,
  DrawerContent,
  DrawerHandle,
  DrawerOverlay,
  DrawerPortal,
} from "../ui/drawer";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

const PaymentMethodSelectionDrawer = ({drawerState, selectedPaymentMethod, setSelectedPaymentMethod}:{drawerState:boolean, selectedPaymentMethod: string, setSelectedPaymentMethod: (selectedValu:string) => void}) => {
    return(
        <Drawer
        open={drawerState}
        // onOpenChange={setDrawerState}
        // onClose={handleCose}
      >
        <DrawerPortal>
          <DrawerOverlay />
          <DrawerHandle />
          <DrawerContent className="max-h-[90vh] pb-4">
            <h1>Payment Method</h1>
            <p>Please select the payment method to pay amount</p>
            <RadioGroup value={selectedPaymentMethod} onValueChange={(valu) => setSelectedPaymentMethod(valu)}>
                <RadioGroupItem id="onPayment" value="onPayment" className="mr-1"/>
                <label className="text-base text-[var(--color-text)] font-medium cursor-pointer">On Paymnet</label>
                <RadioGroupItem id="onPayment" value="offPayment" className="mr-1"/>
                <label className="text-base text-[var(--color-text)] font-medium cursor-pointer">Off Paymnet</label>    
            </RadioGroup>
          </DrawerContent>
        </DrawerPortal>
      </Drawer>
    )
}

export default PaymentMethodSelectionDrawer