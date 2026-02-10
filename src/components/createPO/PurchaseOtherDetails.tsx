import { useState, useEffect } from "react";
import { Button } from "../ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@radix-ui/react-popover";
import { cn } from "@/lib/utils";
import { CalendarIcon, X } from "lucide-react";
import { format, parseISO } from "date-fns";
import { Calendar } from "../ui/calendar";
import { InputWithValidation } from "../ui/InputWithValidation";
import { useFormContext } from "@/hooks/formContext";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { updateErrorDetails } from "@/store/slices/errorSlice";
import { updateOtherDetails } from "@/store/slices/purchaseOrderSlice";
import BBPSNPSTFooter from "@/utils/BBPSNPSTFooter";
import SingleDatePicker from "../ui/SingleDatePicker";

interface PaymentMilestone {
  paymentDate: Date | undefined;
  dueAmount: string;
}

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
  }: any = useFormContext();

  const [datePickerOpen, setDatePickerOpen] = useState(false);
  const [activeMilestoneIndex, setActiveMilestoneIndex] = useState<
    number | null
  >(null);
  const [activeDateField, setActiveDateField] = useState<
    "paymentMilestone" | "receiptAdviceDate" | null
  >(null);
  const units = [
    { label: "Kilogram", value: "Kilogram" },
    { label: "Gram", value: "Gram" },
    { label: "Quintal", value: "Quintal" },
    { label: "Bundle", value: "Bundle" },
  ];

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

  const [paymentMilestones, setPaymentMilestones] = useState<
    PaymentMilestone[]
  >(() => {
    const initialMilestones =
      purchaseInfo.purchaseOrder.paymentMilestones || [];
    return initialMilestones.length > 0
      ? initialMilestones.map((milestone) => ({
          paymentDate: milestone.milestoneDate
            ? typeof milestone.milestoneDate === "string"
              ? parseISO(milestone.milestoneDate)
              : new Date(milestone.milestoneDate)
            : undefined,
          dueAmount: milestone.dueAmount || "",
        }))
      : [{ paymentDate: undefined, dueAmount: "" }];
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
    },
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

  const handleMilestoneChange = (
    index: number,
    field: keyof PaymentMilestone,
    value: Date | string | undefined,
  ) => {
    setPaymentMilestones((prev) =>
      prev.map((milestone, i) =>
        i === index ? { ...milestone, [field]: value } : milestone,
      ),
    );
    if (field === "paymentDate") {
      const formattedValue =
        value instanceof Date ? format(value, "dd/MM/yyyy") : value || "";
      setFieldValue(`paymentMilestones[${index}].paymentDate`, formattedValue);
      clearFieldError(`paymentMilestones[${index}].paymentDate`);
    } else if (field === "dueAmount") {
      setFieldValue(`paymentMilestones[${index}].dueAmount`, value || "");
      clearFieldError(`paymentMilestones[${index}].dueAmount`);
    }
  };

  const addMilestone = () => {
    setPaymentMilestones((prev) => [
      ...prev,
      { paymentDate: undefined, dueAmount: "" },
    ]);
  };

  const removeMilestone = (index: number) => {
    if (paymentMilestones.length > 1) {
      const updatedMilestones = paymentMilestones.filter((_, i) => i !== index);
      setPaymentMilestones(updatedMilestones);
      setFieldValue(
        "paymentMilestones",
        updatedMilestones.map((milestone) => ({
          paymentDate: milestone.paymentDate
            ? format(milestone.paymentDate, "dd/MM/yyyy")
            : "",
          dueAmount: milestone.dueAmount,
        })),
      );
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

  const handleSkip = () => {
    setActiveStep(activeStep + 1);
  };

  const handleNext = () => {
    try {
      // Filter out milestones with invalid or undefined dates

      console.log();
      const validMilestones = paymentMilestones
        .filter(
          (milestone) =>
            milestone.paymentDate && !isNaN(milestone.paymentDate.getTime()),
        )
        .map((milestone) => ({
          milestoneDate: formatDate(
            format(milestone.paymentDate!, "dd/MM/yyyy"),
          ),
          dueAmount: milestone.dueAmount,
        }));

      const dataToDispatch = {
        ...formData,
        paymentMilestones: validMilestones,
        receiptAdviceDate:
          receiptAdviceDate && !isNaN(receiptAdviceDate.getTime())
            ? formatDate(format(receiptAdviceDate, "dd/MM/yyyy"))
            : "",
      };
      dispatch(updateOtherDetails(dataToDispatch));
      setActiveStep(activeStep + 1);
    } catch (error) {
      console.log(error);
      dispatch(
        updateErrorDetails({
          title: "Error",
          displayError: "Failed to save other details",
          success: false,
        }),
      );
    }
  };

  const formatDate = (inputDate) => {
    const [day, month, year] = inputDate.split("/");
    return `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
  };

  const handleClear = () => {
    const clearedFormData = {
      termDescription: "",
      taxDescription: "",
      paymentAmount: "",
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
    setPaymentMilestones([{ paymentDate: undefined, dueAmount: "" }]);
    setReceiptAdviceDate(undefined);
    setUnitsDrawerOpen(false);

    Object.keys(clearedFormData).forEach((key) => {
      setFieldValue(key, "");
    });
    setFieldValue("paymentMilestones", [{ paymentDate: "", dueAmount: "" }]);
    setFieldValue("receiptAdviceDate", "");
  };

  const handleSingleDateSelect = (date: Date) => {
    if (!activeDateField) return;

    const formatted = format(date, "dd/MM/yyyy");

    // ✅ Payment Milestone Date
    if (
      activeDateField === "paymentMilestone" &&
      activeMilestoneIndex !== null
    ) {
      handleMilestoneChange(activeMilestoneIndex, "paymentDate", date);
    }

    // ✅ Receipt Advice Date
    if (activeDateField === "receiptAdviceDate") {
      setReceiptAdviceDate(date);
      setFieldValue("receiptAdviceDate", formatted);
      clearFieldError("receiptAdviceDate");
    }

    setDatePickerOpen(false);
    setActiveDateField(null);
    setActiveMilestoneIndex(null);
  };

  return (
    <div className="flex flex-col gap-5 bg-[#fff] p-6 flex-1 mx-4 rounded-[10px]  mt-28 mb-[150px]">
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
            className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196] "
            placeholder="Enter Tax Description"
            error={formErrors.taxDescription}
          />
        </div>

        {/* Payment Milestones */}
        <div>
          <div className="flex justify-between items-center mb-3">
            <h1 className="text-lg font-bold">Payment Milestones</h1>
            <button
              onClick={addMilestone}
              className="text-[#09A0DC] underline text-lg"
            >
              + Add Milestone
            </button>
          </div>
          {paymentMilestones.map((milestone, index) => (
            <div key={index} className="space-y-4 mb-6">
              <div className="flex items-center justify-between">
                <label className="block text-sm font-medium text-[#222]">
                  Payment Milestone {index + 1}
                </label>
                {paymentMilestones.length > 1 && (
                  <button
                    onClick={() => removeMilestone(index)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-[#222] mb-1">
                  Payment Date
                </label>
                <Button
                  type="button"
                  className={cn(
                    "w-full text-left px-5 h-[48px] rounded-[9px] py-3 text-base",
                    "bg-[#e0e1e475] text-[#222]",
                    "hover:bg-[#e0e1e475] hover:text-[#222]",
                    "focus:bg-[#e0e1e475] active:bg-[#e0e1e475]",
                    "flex items-center justify-between",
                  )}
                  onClick={() => {
                    setActiveDateField("paymentMilestone");
                    setActiveMilestoneIndex(index);
                    setDatePickerOpen(true);
                  }}
                >
                  {milestone.paymentDate
                    ? format(milestone.paymentDate, "dd/MM/yyyy")
                    : "Select Payment Date"}
                  <CalendarIcon className="h-4 w-4 text-[#0e7077]" />
                </Button>

                {formErrors[`paymentMilestones[${index}].paymentDate`] && (
                  <p className="text-red-500 text-xs mt-1">
                    {formErrors[`paymentMilestones[${index}].paymentDate`]}
                  </p>
                )}
              </div>
              <div>
                <label
                  htmlFor={`dueAmount-${index}`}
                  className="block text-sm font-medium text-[#222] mb-1"
                >
                  Due Amount
                </label>
                <InputWithValidation
                  id={`dueAmount-${index}`}
                  name={`dueAmount-${index}`}
                  value={milestone.dueAmount}
                  onChange={(e) => {
                    const val = e.target.value;
                    if (/^\d*\.?\d*$/.test(val)) {
                      handleMilestoneChange(index, "dueAmount", val);
                    }
                  }}
                  className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
                  placeholder="Enter Due Amount"
                  error={formErrors[`paymentMilestones[${index}].dueAmount`]}
                />
              </div>
            </div>
          ))}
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
          <Button
            type="button"
            className={cn(
              "w-full text-left rounded-[9px] h-[48px] px-5 py-3 text-base",
              "bg-[#e0e1e475] text-[#222]",
              "hover:bg-[#e0e1e475] hover:text-[#0e7077]",
              "focus:bg-[#e0e1e475] active:bg-[#e0e1e475]",
              "flex items-center justify-between",
            )}
            onClick={() => {
              setActiveDateField("receiptAdviceDate");
              setDatePickerOpen(true);
            }}
          >
            {receiptAdviceDate
              ? format(receiptAdviceDate, "dd/MM/yyyy")
              : "Select Receipt Advice Date"}
            <CalendarIcon className="h-4 w-4 text-[#222]" />
          </Button>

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
            className="bg-[#F3F3F3] text-[#222] text-base border-none bg-none placeholder:text-[#8E9196]"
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

        {datePickerOpen && (
          <SingleDatePicker
            isModalOpen={datePickerOpen}
            onClose={() => setDatePickerOpen(false)}
            onDateSelect={handleSingleDateSelect}
          />
        )}

        <div className="flex  fixed bottom-[45px] left-0 gap-4 px-5 py-4 self-center bg-[#79D0B7] justify-center w-full">
          <Button
            variant="outline"
            className="flex-1 text-[#0E7077] border-[#0E7077] bg-transparent"
            onClick={handleClear}
          >
            Clear
          </Button>
          <Button
            className="flex-1 bg-[#0E7077] hover:bg-[#0E7077] text-white font-semibold"
            onClick={handleNext}
          >
            {purchaseInfo.isEdit ? "Update" : "Save"} & Proceed
          </Button>
        </div>
        <BBPSNPSTFooter />
      </div>
    </div>
  );
};

export default PurchaseOthersDetails;
