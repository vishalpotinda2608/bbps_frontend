import { useState, useEffect } from "react";
import { Button } from "../ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerTrigger,
} from "@/components/ui/drawer";
import DownCaretIcon from "@/components/ui/down-caret";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@radix-ui/react-popover";
import { cn } from "@/lib/utils";
import { CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import { Calendar } from "../ui/calendar";
import { InputWithValidation } from "../ui/InputWithValidation";
import { useFormContext } from "@/hooks/formContext";
import { toast } from "@/hooks/use-toast";
import { useAppDispatch } from "@/store/hooks";
import { updateErrorDetails } from "@/store/slices/errorSlice";
import { updateOtherDetails } from "@/store/slices/purchaseOrderSlice";

const PurchaseOthersDetails = ({
  activeStep,
  setActiveStep,
}: {
  activeStep: number;
  setActiveStep: (step: number) => void;
}) => {
  const dispatch = useAppDispatch();
  const {
    formValues,
    formErrors,
    setFieldValue,
    setFieldError,
    clearFieldError,
  } = useFormContext();

  const [unitsDrawer, setUnitsDrawer] = useState(false);
  const [selectedUnits, setSelectedUnits] = useState(
    formValues.paymentUnits || ""
  );
  const [orderDate, setOrderDate] = useState<Date | undefined>(
    formValues.paymentDate ? new Date(formValues.paymentDate) : undefined
  );
  const [receiptAdviceDate, setReceiptAdviceDate] = useState<Date | undefined>(
    formValues.receiptAdviceDate
      ? new Date(formValues.receiptAdviceDate)
      : undefined
  );

  const [formData, setFormData] = useState({
    termDescription: formValues.termDescription || "",
    taxDescription: formValues.taxDescription || "",

    paymentAmount: formValues.paymentAmount || "",
    dueAmount: formValues.dueAmount || "",

    shippingDescription: formValues.shippingDescription || "",
    bearingParty: formValues.bearingParty || "",
    charges: formValues.charges || "",

    receiptAdviceNo: formValues.receiptAdviceNo || "",
    batchReferenceNo: formValues.batchReferenceNo || "",
    contractRefNo: formValues.contractRefNo || "",
    otherRefNo: formValues.otherRefNo || "",
    projectReferenceNo: formValues.projectReferenceNo || "",
  });

  const units = [
    { label: "Kilogram", value: "Kilogram" },
    { label: "Gram", value: "Gram" },
    { label: "Quintal", value: "Quintal" },
    { label: "Bundle", value: "Bundle" },
  ];

  // Update form context when form data changes
  useEffect(() => {
    Object.entries(formData).forEach(([key, value]) => {
      setFieldValue(key, value.toString());
    });

    // Set dates and units in form context
    if (orderDate) {
      setFieldValue("paymentDate", orderDate.toISOString());
    }

    if (receiptAdviceDate) {
      setFieldValue("receiptAdviceDate", receiptAdviceDate.toISOString());
    }

    if (selectedUnits) {
      setFieldValue("paymentUnits", selectedUnits);
    }
  }, [formData, orderDate, receiptAdviceDate, selectedUnits]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });

    setFieldValue(name, value);
    clearFieldError(name);
  };

  const handlePaymentDateChange = (date: Date | undefined) => {
    const newDate: any = new Date(date).toLocaleDateString();
    setOrderDate(newDate);
    if (newDate) {
      setFieldValue("paymentDate", newDate);
      clearFieldError("paymentDate");
    } else {
      setFieldValue("paymentDate", "");
    }
  };

  const handleReceiptAdviceDateChange = (date: Date | undefined) => {
    const newDate: any = new Date(date).toLocaleDateString();
    setReceiptAdviceDate(newDate);
    if (newDate) {
      setFieldValue("receiptAdviceDate", newDate.toISOString());
      clearFieldError("receiptAdviceDate");
    } else {
      setFieldValue("receiptAdviceDate", "");
    }
  };

  const handleSkip = () => {
    setActiveStep(activeStep + 1);
  };

  const handleNext = () => {
    try {
      console.log({ ...formData, orderDate, receiptAdviceDate });
      dispatch(
        updateOtherDetails({ ...formData, orderDate, receiptAdviceDate })
      );
      dispatch(
        updateErrorDetails({
          title: "Success",
          displayError: "Other details saved successfully",
          success: true,
        })
      );

      setActiveStep(activeStep + 1);
    } catch (error) {
      console.log(error);
    }
  };

  const handleClear = () => {
    setFormData({
      termDescription: "",
      taxDescription: "",
      paymentAmount: "",
      dueAmount: "",
      shippingDescription: "",
      bearingParty: "",
      charges: "",
      receiptAdviceNo: "",
      batchReferenceNo: "",
      contractRefNo: "",
      otherRefNo: "",
      projectReferenceNo: "",
    });

    setOrderDate(undefined);
    setReceiptAdviceDate(undefined);
    setSelectedUnits("");

    // Clear form context
    Object.keys(formData).forEach((key) => {
      setFieldValue(key, "");
    });
    setFieldValue("paymentDate", "");
    setFieldValue("receiptAdviceDate", "");
    setFieldValue("paymentUnits", "");
  };

  return (
    <div className="flex flex-col p-4 space-y-6 mt-20">
      <div className="space-y-4">
        <div>
          <label
            htmlFor="termDescription"
            className="block text-sm font-medium text-[#222] mb-1"
          >
            <div className="flex items-center justify-between">
              Term Description
              <button
                className="text-[#09A0DC] underline text-sm"
                onClick={handleSkip}
              >
                Skip
              </button>
            </div>
          </label>
          <InputWithValidation
            id="termDescription"
            name="termDescription"
            value={formData.termDescription}
            onChange={handleInputChange}
            className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
            placeholder="Enter Term Description"
            error={formErrors.termDescription}
          />
        </div>

        <div>
          <label
            htmlFor="taxDescription"
            className="block text-sm font-medium text-[#222] mb-1"
          >
            Tax Description
          </label>
          <InputWithValidation
            id="taxDescription"
            name="taxDescription"
            value={formData.taxDescription}
            onChange={handleInputChange}
            className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
            placeholder="Enter Tax Description"
            error={formErrors.taxDescription}
          />
        </div>

        {/* Payment Milestone */}
        <h1 className="text-lg font-bold">Payment Milestone</h1>

        <div>
          <label className="block text-sm font-medium text-[#222] mb-1">
            Payment Date
          </label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                className={cn(
                  "w-full text-left px-5 h-[48px] rounded-[9px] py-3 text-base hover-none text-[#222] bg-transparent bg-[#f3f3f3] hover:bg-[#f3f3f3] flex items-center justify-between",
                  !orderDate && "text-[#8E9196]"
                )}
              >
                {orderDate
                  ? format(orderDate, "dd/MM/yyyy")
                  : "Select Payment Date"}
                <CalendarIcon className="ml-auto h-4 w-4 text-[#09A0DC]" />
              </Button>
            </PopoverTrigger>
            <PopoverContent
              className="w-auto p-0 border-none shadow-lg"
              align="start"
            >
              <Calendar
                mode="single"
                selected={orderDate}
                onSelect={(date: Date | undefined) => {
                  if (date) {
                    const newDate: any = new Date(date).toLocaleDateString();
                    console.log(newDate)
                    // setOrderDate(newDate);
                  }
                }}
                initialFocus
              />
            </PopoverContent>
          </Popover>
          {formErrors.paymentDate && (
            <p className="text-red-500 text-xs mt-1">
              {formErrors.paymentDate}
            </p>
          )}
        </div>

        {/* <div>
          <label
            htmlFor="paymentAmount"
            className="block text-sm font-medium text-[#222] mb-1"
          >
            Payment Amount
          </label>
          <InputWithValidation
            id="paymentAmount"
            name="paymentAmount"
            value={formData.paymentAmount}
            onChange={handleInputChange}
            className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
            placeholder="Enter Payment Amount"
            error={formErrors.paymentAmount}
          />
        </div> */}

        <div>
          <label
            htmlFor="dueAmount"
            className="block text-sm font-medium text-[#222] mb-1"
          >
            Enter Due Amount
          </label>
          <InputWithValidation
            id="dueAmount"
            name="dueAmount"
            value={formData.dueAmount}
            onChange={handleInputChange}
            className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
            placeholder="Enter Due Amount"
            error={formErrors.dueAmount}
          />
        </div>

        {/* <button
          className="text-[#09A0DC] font-bold text-sm"
          onClick={handleAddMilestone}
        >
          + Add Milestone
        </button> */}

        {/* Shipping Terms */}
        <h1 className="text-lg font-bold">Shipping Terms</h1>
        <div>
          <label
            htmlFor="shippingDescription"
            className="block text-sm font-medium text-[#222] mb-1"
          >
            Description
          </label>
          <InputWithValidation
            id="shippingDescription"
            name="shippingDescription"
            value={formData.shippingDescription}
            onChange={handleInputChange}
            className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
            placeholder="Enter Description"
            error={formErrors.shippingDescription}
          />
        </div>
        <div>
          <label
            htmlFor="bearingParty"
            className="block text-sm font-medium text-[#222] mb-1"
          >
            Bearing Party
          </label>
          <InputWithValidation
            id="bearingParty"
            name="bearingParty"
            value={formData.bearingParty}
            onChange={handleInputChange}
            className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
            placeholder="Enter Bearing Party"
            error={formErrors.bearingParty}
          />
        </div>
        <div>
          <label
            htmlFor="charges"
            className="block text-sm font-medium text-[#222] mb-1"
          >
            Charges
          </label>
          <InputWithValidation
            id="charges"
            name="charges"
            value={formData.charges}
            onChange={handleInputChange}
            className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
            placeholder="Enter Charges"
            error={formErrors.charges}
          />
        </div>

        {/* Shipping Terms-2 */}
        <h1 className="text-lg font-bold">Contract Reference Details</h1>
        <div>
          <label
            htmlFor="receiptAdviceNo"
            className="block text-sm font-medium text-[#222] mb-1"
          >
            Receipt Advice No.
          </label>
          <InputWithValidation
            id="receiptAdviceNo"
            name="receiptAdviceNo"
            value={formData.receiptAdviceNo}
            onChange={handleInputChange}
            className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
            placeholder="Enter Receipt Advice No."
            error={formErrors.receiptAdviceNo}
          />
        </div>
        <div>
          <label
            htmlFor="receiptAdviceDate"
            className="block text-sm font-medium text-[#222] mb-1"
          >
            Receipt Advice Date
          </label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                className={cn(
                  "w-full text-left rounded-[9px] h-[48px] px-5 py-3 text-base hover-none text-[#222] bg-transparent bg-[#f3f3f3] hover:bg-[#f3f3f3] flex items-center justify-between",
                  !receiptAdviceDate && "text-[#8E9196]"
                )}
              >
                {receiptAdviceDate
                  ? format(receiptAdviceDate, "dd/MM/yyyy")
                  : "Select Receipt Advice Date"}
                <CalendarIcon className="ml-auto h-4 w-4 text-[#09A0DC]" />
              </Button>
            </PopoverTrigger>
            <PopoverContent
              className="w-auto p-0 border-none shadow-lg"
              align="start"
            >
              <Calendar
                mode="single"
                selected={receiptAdviceDate}
                onSelect={(date: Date | undefined) => {
                  if (date) {
                    const newDate: any = new Date(date).toLocaleDateString();
                    console.log(newDate)
                    // setReceiptAdviceDate(newDate);
                  }
                }}
                initialFocus
              />
            </PopoverContent>
          </Popover>
          {formErrors.receiptAdviceDate && (
            <p className="text-red-500 text-xs mt-1">
              {formErrors.receiptAdviceDate}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="batchReferenceNo"
            className="block text-sm font-medium text-[#222] mb-1"
          >
            Batch Reference No.
          </label>
          <InputWithValidation
            id="batchReferenceNo"
            name="batchReferenceNo"
            value={formData.batchReferenceNo}
            onChange={handleInputChange}
            className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
            placeholder="Enter Batch Reference No"
            error={formErrors.batchReferenceNo}
          />
        </div>
        <div>
          <label
            htmlFor="contractRefNo"
            className="block text-sm font-medium text-[#222] mb-1"
          >
            Contract Reference No
          </label>
          <InputWithValidation
            id="contractRefNo"
            name="contractRefNo"
            value={formData.contractRefNo}
            onChange={handleInputChange}
            className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
            placeholder="Enter Contract Reference No"
            error={formErrors.contractRefNo}
          />
        </div>

        <div>
          <label
            htmlFor="otherRefNo"
            className="block text-sm font-medium text-[#222] mb-1"
          >
            Other Reference No.
          </label>
          <InputWithValidation
            id="otherRefNo"
            name="otherRefNo"
            value={formData.otherRefNo}
            onChange={handleInputChange}
            className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
            placeholder="Enter Other Reference No"
            error={formErrors.otherRefNo}
          />
        </div>

        <div>
          <label
            htmlFor="projectReferenceNo"
            className="block text-sm font-medium text-[#222] mb-1"
          >
            Project Reference No.
          </label>
          <InputWithValidation
            id="projectReferenceNo"
            name="projectReferenceNo"
            value={formData.projectReferenceNo}
            onChange={handleInputChange}
            className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
            placeholder="Enter Project Reference No"
            error={formErrors.projectReferenceNo}
          />
        </div>

        <div className="flex z-4 p-4 mt-4 gap-4 fixed bottom-0 self-center bg-white border border-white justify-center w-[95%]">
          <Button
            variant="outline"
            className="w-full border border-[#e1e1e1] text-[#222] hover:bg-[#f3f3f3] rounded-[8px] h-12"
            onClick={handleClear}
          >
            Clear
          </Button>
          <Button
            className="w-full bg-[#09A0DC] hover:bg-[#0890c4] text-white rounded-[8px] h-12"
            onClick={handleNext}
          >
            Save & Proceed
          </Button>
        </div>
      </div>
    </div>
  );
};

export default PurchaseOthersDetails;
