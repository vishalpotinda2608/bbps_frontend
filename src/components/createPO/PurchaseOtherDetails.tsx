import { useState, useEffect } from "react";
import { Button } from "../ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@radix-ui/react-popover";
import { cn } from "@/lib/utils";
import { CalendarIcon } from "lucide-react";
import { format, parseISO } from "date-fns"; // Ensure parseISO is imported
import { Calendar } from "../ui/calendar";
import { InputWithValidation } from "../ui/InputWithValidation";
import { useFormContext } from "@/hooks/formContext";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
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
  const purchaseInfo = useAppSelector((state) => state.purchaseOrder);
  const {
    formValues,
    formErrors,
    setFieldValue,
    setFieldError,
    clearFieldError,
  } = useFormContext();

  const units = [
    { label: "Kilogram", value: "Kilogram" },
    { label: "Gram", value: "Gram" },
    { label: "Quintal", value: "Quintal" },
    { label: "Bundle", value: "Bundle" },
  ];

  // Initialize dates, ensuring they are Date objects
  const [formData, setFormData] = useState({
    termDescription:
      formValues.termDescription ||
      purchaseInfo.purchaseOrder.poInfos[0].detailType ||
      "",
    taxDescription:
      formValues.taxDescription ||
      purchaseInfo.purchaseOrder.poInfos[0].detailValue ||
      "",
    paymentAmount: formValues.paymentAmount || "",
    dueAmount:
      formValues.dueAmount ||
      purchaseInfo.purchaseOrder.paymentMilestones[0]?.dueAmount ||
      "",
    shippingDescription:
      formValues.shippingDescription ||
      purchaseInfo.purchaseOrder.shippingTermsDetails.terms ||
      "",
    bearingParty:
      formValues.bearingParty ||
      purchaseInfo.purchaseOrder.shippingTermsDetails.bearingParty ||
      "",
    charges:
      formValues.charges ||
      purchaseInfo.purchaseOrder.shippingTermsDetails.charges ||
      "",
    receiptAdviceNo:
      formValues.receiptAdviceNo ||
      purchaseInfo.purchaseOrder.contractReferenceDetails[0]?.receiptAdviceNo ||
      "",
    batchReferenceNo:
      formValues.batchReferenceNo ||
      purchaseInfo.purchaseOrder.contractReferenceDetails[0]
        ?.batchReferenceNo ||
      "",
    contractRefNo:
      formValues.contractRefNo ||
      purchaseInfo.purchaseOrder.contractReferenceDetails[0]
        ?.contractReferenceNo ||
      "",
    otherRefNo:
      formValues.otherRefNo ||
      purchaseInfo.purchaseOrder.contractReferenceDetails[0]
        ?.extraReferenceNo ||
      "",
    projectReferenceNo:
      formValues.projectReferenceNo ||
      purchaseInfo.purchaseOrder.contractReferenceDetails[0]
        ?.projectReferenceNo ||
      "",
  });

  // Initialize dates as Date objects, handling string or undefined cases
  const [orderDate, setOrderDate] = useState<Date | undefined>(() => {
    const initialDate =
      formValues.paymentDate ||
      purchaseInfo.purchaseOrder.paymentMilestones[0]?.milestoneDate;
    if (initialDate) {
      return typeof initialDate === "string"
        ? parseISO(initialDate)
        : new Date(initialDate);
    }
    return undefined;
  });

  const [receiptAdviceDate, setReceiptAdviceDate] = useState<Date | undefined>(
    () => {
      const initialDate =
        formValues.receiptAdviceDate ||
        purchaseInfo.purchaseOrder.contractReferenceDetails[0]
          ?.receiptAdviceDate;
      if (initialDate) {
        return typeof initialDate === "string"
          ? parseISO(initialDate)
          : new Date(initialDate);
      }
      return undefined;
    }
  );

  const [unitsDrawerOpen, setUnitsDrawerOpen] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    setFieldValue(name, value);
    clearFieldError(name);
  };

  const handlePaymentDateChange = (date: Date | undefined) => {
    setOrderDate(date);
    if (date) {
      const formattedDate = format(date, "dd/MM/yyyy");
      setFieldValue("paymentDate", formattedDate);
      clearFieldError("paymentDate");
    } else {
      setFieldValue("paymentDate", "");
    }
  };

  const handleReceiptAdviceDateChange = (date: Date | undefined) => {
    setReceiptAdviceDate(date);
    if (date) {
      const formattedDate = format(date, "dd/MM/yyyy");
      setFieldValue("receiptAdviceDate", formattedDate);
      clearFieldError("receiptAdviceDate");
    } else {
      setFieldValue("receiptAdviceDate", "");
    }
  };

  const handleUnitsChange = (value: string) => {
    setFormData((prev) => ({
      ...prev,
      paymentUnits: value,
    }));
    setFieldValue("paymentUnits", value);
    clearFieldError("paymentUnits");
    setUnitsDrawerOpen(false);
  };

  const getUnitLabel = (value: string) => {
    const unit = units.find((u) => u.value === value);
    return unit ? unit.label : "Select Units";
  };

  const validateForm = () => {
    let isValid = true;
    // Clear existing errors
    clearFieldError("paymentUnits");
    // Add validation logic if needed
    return isValid;
  };

  const handleSkip = () => {
    setActiveStep(activeStep + 1);
  };

  const handleNext = () => {
    if (validateForm()) {
      try {
        const dataToDispatch = {
          ...formData,
          paymentDate:orderDate,
          receiptAdviceDate: receiptAdviceDate
        };
        dispatch(updateOtherDetails(dataToDispatch));
        setActiveStep(activeStep + 1);
      } catch (error) {
        dispatch(
          updateErrorDetails({
            title: "Error",
            displayError: "Failed to save other details",
            success: false,
          })
        );
      }
    } else {
      dispatch(
        updateErrorDetails({
          title: "Validation Error",
          displayError: "Please fill in all required fields.",
          success: false,
        })
      );
    }
  };

  const handleClear = () => {
    const clearedFormData = {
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
      paymentUnits: "",
    };

    setFormData(clearedFormData);
    setOrderDate(undefined);
    setReceiptAdviceDate(undefined);
    setUnitsDrawerOpen(false);

    Object.keys(clearedFormData).forEach((key) => {
      setFieldValue(key, "");
    });
    setFieldValue("paymentDate", "");
    setFieldValue("receiptAdviceDate", "");
  };

  return (
    <div className="flex flex-col p-4 space-y-6 mt-20">
      <div className="space-y-4">
        {/* Term Description */}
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
                onSelect={handlePaymentDateChange}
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

        <div>
          <label
            htmlFor="dueAmount"
            className="block text-sm font-medium text-[#222] mb-1"
          >
            Due Amount
          </label>
          <InputWithValidation
            id="dueAmount"
            name="dueAmount"
            value={formData.dueAmount}
            onChange={(e) => {
              const val = e.target.value;
              if (/^\d*\.?\d*$/.test(val)) {
                handleInputChange(e);
              }
            }}
            className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
            placeholder="Enter Due Amount"
            error={formErrors.dueAmount}
          />
        </div>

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
            onChange={(e) => {
              const val = e.target.value;
              if (/^\d*\.?\d*$/.test(val)) {
                handleInputChange(e);
              }
            }}
            className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
            placeholder="Enter Charges"
            error={formErrors.charges}
          />
        </div>

        {/* Contract Reference Details */}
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
                onSelect={handleReceiptAdviceDateChange}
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
            {purchaseInfo.isEdit ? 'Upadate' : 'Save'} & Proceed
          </Button>
        </div>
      </div>
    </div>
  );
};

export default PurchaseOthersDetails;
