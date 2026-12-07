import React, { useState, useEffect } from "react";
import { format } from "date-fns";
import { Calendar as CalendarIcon } from "lucide-react";
import { Button } from "../ui/button";
import { Calendar } from "../ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { cn } from "@/lib/utils";
import { InputWithValidation } from "../ui/InputWithValidation";
import { useFormContext } from "@/hooks/formContext";
import { toast } from "@/hooks/use-toast";
import { useAppDispatch } from "@/store/hooks";
import { updateItemsDetails } from "@/store/slices/purchaseOrderSlice";
import { updateErrorDetails } from "@/store/slices/errorSlice";
import { isMockMode } from "@/mock";

const ItemDetails = ({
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

  const [formData, setFormData] = useState({
    orderLineRef: formValues.orderLineRef || "",
    serialNumber: formValues.serialNumber || "",
    itemCode: formValues.itemCode || "",
    productDescription: formValues.productDescription || "",
    hsnCode: formValues.hsnCode || "",
    barCode: formValues.barCode || "",
    batchNumber: formValues.batchNumber || "",
  });

  const [expiryDate, setExpiryDate] = useState<Date | undefined>(
    formValues.expiryDate ? new Date(formValues.expiryDate) : undefined
  );

  const [warrantyDate, setWarrantyDate] = useState<Date | undefined>(
    formValues.warrantyDate ? new Date(formValues.warrantyDate) : undefined
  );

  // Update form context when form data changes
  useEffect(() => {
    Object.entries(formData).forEach(([key, value]) => {
      setFieldValue(key, value.toString());
    });

    // Set dates in form context
    if (expiryDate) {
      setFieldValue("expiryDate", expiryDate.toISOString());
    }

    if (warrantyDate) {
      setFieldValue("warrantyDate", warrantyDate.toISOString());
    }
  }, [formData, expiryDate, warrantyDate]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });

    setFieldValue(name, value);
    clearFieldError(name);
  };

  const handleExpiryDateChange = (date: Date | undefined) => {
    setExpiryDate(date);
    if (date) {
      setFieldValue("expiryDate", date.toISOString());
      clearFieldError("expiryDate");
    } else {
      setFieldValue("expiryDate", "");
    }
  };

  const handleWarrantyDateChange = (date: Date | undefined) => {
    setWarrantyDate(date);
    if (date) {
      setFieldValue("warrantyDate", date.toISOString());
      clearFieldError("warrantyDate");
    } else {
      setFieldValue("warrantyDate", "");
    }
  };

  const handleSkip = () => {
    setActiveStep(activeStep + 1);
  };

  const validateForm = () => {
    if (isMockMode) return true;
    let isValid = true;

    // Minimal validation - we're only requiring item code in this example
    if (!formData.itemCode.trim()) {
      setFieldError("itemCode", "Item Code is required");
      isValid = false;
    }

    return isValid;
  };

  const handleNext = () => {
    if (validateForm()) {
      // Format data for redux store
      const itemDetailsData = {
        items: [
          {
            id: "1", // Generate unique ID in real app
            itemName: formData.productDescription,
            quantity: 1, // Default value
            unit: "", // Will be set in Quality Details
            deliveryDate: formValues.deliveryDate || "",
          },
        ],
      };

      // Update redux store
      dispatch(updateItemsDetails(itemDetailsData));

      dispatch(
        updateErrorDetails({
          title: "Success",
          displayError: "Item details saved successfully",
          success: true,
        })
      );

      setActiveStep(activeStep + 1);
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
    setFormData({
      orderLineRef: "",
      serialNumber: "",
      itemCode: "",
      productDescription: "",
      hsnCode: "",
      barCode: "",
      batchNumber: "",
    });

    setExpiryDate(undefined);
    setWarrantyDate(undefined);

    // Clear form context
    Object.keys(formData).forEach((key) => {
      setFieldValue(key, "");
    });
    setFieldValue("expiryDate", "");
    setFieldValue("warrantyDate", "");
  };

  return (
    <div className="flex flex-col p-4 space-y-6 mt-28">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-medium text-[#222]">
            Order Line Reference
          </h2>
          <button
            className="text-[#09A0DC] underline text-sm"
            onClick={handleSkip}
          >
            Skip
          </button>
        </div>
        <InputWithValidation
          placeholder="Enter Order Line Reference"
          className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
          name="orderLineRef"
          value={formData.orderLineRef}
          onChange={handleInputChange}
          error={formErrors.orderLineRef}
        />

        <div>
          <label className="block text-base font-medium text-[#222] mb-2">
            Product Serial Number
          </label>
          <InputWithValidation
            placeholder="Enter Product Serial Number"
            className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
            name="serialNumber"
            value={formData.serialNumber}
            onChange={handleInputChange}
            error={formErrors.serialNumber}
          />
        </div>

        <div>
          <label className="block text-base font-medium text-[#222] mb-2">
            Item Code<span className="text-[#ea384c]">*</span>
          </label>
          <InputWithValidation
            placeholder="Enter Item Code"
            className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
            name="itemCode"
            value={formData.itemCode}
            onChange={handleInputChange}
            error={formErrors.itemCode}
          />
        </div>

        <div>
          <label className="block text-base font-medium text-[#222] mb-2">
            Product Description
          </label>
          <InputWithValidation
            placeholder="Enter Product Description"
            className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
            name="productDescription"
            value={formData.productDescription}
            onChange={handleInputChange}
            error={formErrors.productDescription}
          />
        </div>

        <div>
          <label className="block text-base font-medium text-[#222] mb-2">
            HSN Code
          </label>
          <InputWithValidation
            placeholder="Enter HSN Code"
            className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
            name="hsnCode"
            value={formData.hsnCode}
            onChange={handleInputChange}
            error={formErrors.hsnCode}
          />
        </div>

        <div>
          <label className="block text-base font-medium text-[#222] mb-2">
            Bar Code
          </label>
          <InputWithValidation
            placeholder="Enter Bar Code"
            className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
            name="barCode"
            value={formData.barCode}
            onChange={handleInputChange}
            error={formErrors.barCode}
          />
        </div>

        <div className="pt-4">
          <h3 className="text-lg font-medium text-[#222] mb-4">
            Batch Details
          </h3>

          <div className="space-y-4">
            <div>
              <label className="block text-base font-medium text-[#222] mb-2">
                Batch Number
              </label>
              <InputWithValidation
                placeholder="Enter Batch Number"
                className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
                name="batchNumber"
                value={formData.batchNumber}
                onChange={handleInputChange}
                error={formErrors.batchNumber}
              />
            </div>

            <div>
              <label className="block text-base font-medium text-[#222] mb-2">
                Expiry Date
              </label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant={"outline"}
                    className={cn(
                      "w-full text-left h-[48px] px-5 py-3 rounded-[8px] border-none text-base hover-none text-[#222] bg-transparent bg-[#f3f3f3] hover:bg-[#f3f3f3] flex items-center justify-between",
                      !expiryDate && "text-[#8E9196]"
                    )}
                  >
                    {expiryDate
                      ? format(expiryDate, "dd/MM/yyyy")
                      : "Select Expiry Date"}
                    <CalendarIcon className="ml-auto h-4 w-4 text-[#09A0DC]" />
                  </Button>
                </PopoverTrigger>
                <PopoverContent
                  className="w-auto p-0 border-none"
                  align="start"
                >
                  <Calendar
                    mode="single"
                    selected={expiryDate}
                    onSelect={handleExpiryDateChange}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
              {formErrors.expiryDate && (
                <p className="text-red-500 text-xs mt-1">
                  {formErrors.expiryDate}
                </p>
              )}
            </div>

            <div>
              <label className="block text-base font-medium text-[#222] mb-2">
                Batch Warranty Date
              </label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant={"outline"}
                    className={cn(
                      "w-full text-left px-5 py-3 h-[48px] rounded-[8px] border-none text-base hover-none text-[#222] bg-transparent bg-[#f3f3f3] hover:bg-[#f3f3f3] flex items-center justify-between",
                      !warrantyDate && "text-[#8E9196]"
                    )}
                  >
                    {warrantyDate
                      ? format(warrantyDate, "dd/MM/yyyy")
                      : "Select Warranty Date"}
                    <CalendarIcon className="ml-auto h-4 w-4 text-[#09A0DC]" />
                  </Button>
                </PopoverTrigger>
                <PopoverContent
                  className="w-auto p-0 border-none"
                  align="start"
                >
                  <Calendar
                    mode="single"
                    selected={warrantyDate}
                    onSelect={handleWarrantyDateChange}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
              {formErrors.warrantyDate && (
                <p className="text-red-500 text-xs mt-1">
                  {formErrors.warrantyDate}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Buttons */}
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

export default ItemDetails;
