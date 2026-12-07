import React, { useState, useEffect } from "react";
import { Button } from "../ui/button";
import { IndianRupee } from "lucide-react";
import { InputWithValidation } from "../ui/InputWithValidation";
import { useFormContext } from "@/hooks/formContext";
import { toast } from "@/hooks/use-toast";
import { useAppDispatch } from "@/store/hooks";
import { updateItemPricing } from "@/store/slices/purchaseOrderSlice";
import { updateErrorDetails } from "@/store/slices/errorSlice";
import { isMockMode } from "@/mock";

interface ItemPricingProps {
  activeStep: number;
  setActiveStep: (step: number) => void;
}

const ItemPricing: React.FC<ItemPricingProps> = ({
  activeStep,
  setActiveStep,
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
    pricePerUnit: formValues.pricePerUnit || "",
    totalAmount: formValues.totalAmount || "1000.00", // Default value for display
    otherAmount: formValues.otherAmount || "",
    discount: formValues.discount || "",
    preTax: formValues.preTax || "",
    cgstAmount: formValues.cgstAmount || "",
    sgstAmount: formValues.sgstAmount || "",
    ugstAmount: formValues.ugstAmount || "",
    igstAmount: formValues.igstAmount || "",
    cessAmount: formValues.cessAmount || "",
    cessNonAdvol: formValues.cessNonAdvol || "",
    stateCessAmount: formValues.stateCessAmount || "",
    stateCessNonAdvol: formValues.stateCessNonAdvol || "",
    taxName: formValues.taxName || "",
    taxRate: formValues.taxRate || "",
    taxAmount: formValues.taxAmount || "",
    sumOtherAmount: formValues.sumOtherAmount || "1100", // Default value for display
  });

  // Update form context when form data changes
  useEffect(() => {
    Object.entries(formData).forEach(([key, value]) => {
      setFieldValue(key, value.toString());
    });
  }, [formData]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });

    setFieldValue(name, value);
    clearFieldError(name);
  };

  const validateForm = () => {
    if (isMockMode) return true;
    let isValid = true;

    if (!formData.pricePerUnit.trim()) {
      setFieldError("pricePerUnit", "Price Per Unit is required");
      isValid = false;
    }

    return isValid;
  };

  const handleNext = () => {
    if (validateForm()) {
      // Format data for redux store
      const itemPricingData = {
        basePrice: parseFloat(formData.pricePerUnit) || 0,
        taxes: 0, // Calculate taxes based on the various tax fields if needed
        totalPrice: parseFloat(formData.totalAmount) || 0,
        currency: "INR",
        paymentTerms: "",
      };

      // Update redux store
      dispatch(updateItemPricing(itemPricingData));
      dispatch(
        updateErrorDetails({
          title: "Success",
          displayError: "Item pricing saved successfully",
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
    const defaultFormData = {
      pricePerUnit: "",
      totalAmount: "1000.00",
      otherAmount: "",
      discount: "",
      preTax: "",
      cgstAmount: "",
      sgstAmount: "",
      ugstAmount: "",
      igstAmount: "",
      cessAmount: "",
      cessNonAdvol: "",
      stateCessAmount: "",
      stateCessNonAdvol: "",
      taxName: "",
      taxRate: "",
      taxAmount: "",
      sumOtherAmount: "1100",
    };

    setFormData(defaultFormData);

    // Clear form context except for default display values
    Object.entries(defaultFormData).forEach(([key, value]) => {
      setFieldValue(key, value);
    });
  };

  return (
    <div className="flex flex-col p-4 space-y-6 mt-6">
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-[#222] mb-1">
            Price Per Unit<span className="text-red-500">*</span>
          </label>
          <InputWithValidation
            placeholder="Price per Unit"
            className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
            name="pricePerUnit"
            value={formData.pricePerUnit}
            onChange={handleInputChange}
            error={formErrors.pricePerUnit}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[#222] mb-1">
            Total Amount
          </label>
          <div className="bg-[#F3F3F3] rounded-[9px] h-[48px] px-3 py-2 text-base text-[#222] flex items-center">
            <IndianRupee className="h-4 w-4 mr-1" /> {formData.totalAmount}
          </div>
        </div>

        <div>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-[#222] mb-1">
                Other Amount
              </label>
              <InputWithValidation
                placeholder="₹0.00"
                className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
                name="otherAmount"
                value={formData.otherAmount}
                onChange={handleInputChange}
                error={formErrors.otherAmount}
              />
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-lg font-medium text-[#222] mb-4">
            Additional Charges
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-[#222] mb-1">
                Discount
              </label>
              <InputWithValidation
                placeholder="10.00%"
                className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
                name="discount"
                value={formData.discount}
                onChange={handleInputChange}
                error={formErrors.discount}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#222] mb-1">
                Pre-Tax
              </label>
              <InputWithValidation
                placeholder="₹10.00"
                className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
                name="preTax"
                value={formData.preTax}
                onChange={handleInputChange}
                error={formErrors.preTax}
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-[#222] mb-1">
              CGST Amount
            </label>
            <InputWithValidation
              placeholder="₹10.00"
              className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
              name="cgstAmount"
              value={formData.cgstAmount}
              onChange={handleInputChange}
              error={formErrors.cgstAmount}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-[#222] mb-1">
              SGST Amount
            </label>
            <InputWithValidation
              placeholder="₹10.00"
              className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
              name="sgstAmount"
              value={formData.sgstAmount}
              onChange={handleInputChange}
              error={formErrors.sgstAmount}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-[#222] mb-1">
              UGST Amount
            </label>
            <InputWithValidation
              placeholder="₹10.00"
              className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
              name="ugstAmount"
              value={formData.ugstAmount}
              onChange={handleInputChange}
              error={formErrors.ugstAmount}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-[#222] mb-1">
              IGST Amount
            </label>
            <InputWithValidation
              placeholder="₹10.00"
              className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
              name="igstAmount"
              value={formData.igstAmount}
              onChange={handleInputChange}
              error={formErrors.igstAmount}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-[#222] mb-1">
              CESS Amount
            </label>
            <InputWithValidation
              placeholder="₹10.00"
              className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
              name="cessAmount"
              value={formData.cessAmount}
              onChange={handleInputChange}
              error={formErrors.cessAmount}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-[#222] mb-1">
              CESS Non-Advol Amt
            </label>
            <InputWithValidation
              placeholder="₹10.00"
              className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
              name="cessNonAdvol"
              value={formData.cessNonAdvol}
              onChange={handleInputChange}
              error={formErrors.cessNonAdvol}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-[#222] mb-1">
              STATE CESS Amount
            </label>
            <InputWithValidation
              placeholder="₹10.00"
              className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
              name="stateCessAmount"
              value={formData.stateCessAmount}
              onChange={handleInputChange}
              error={formErrors.stateCessAmount}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-[#222] mb-1">
              State Cess Non-Advol Amt.
            </label>
            <InputWithValidation
              placeholder="₹10.00"
              className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
              name="stateCessNonAdvol"
              value={formData.stateCessNonAdvol}
              onChange={handleInputChange}
              error={formErrors.stateCessNonAdvol}
            />
          </div>
        </div>

        <div>
          <h3 className="text-base font-medium text-[#222] mb-4">
            Other Taxes
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-[#222] mb-1">
                Tax Name
              </label>
              <InputWithValidation
                placeholder="5.00%"
                className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
                name="taxName"
                value={formData.taxName}
                onChange={handleInputChange}
                error={formErrors.taxName}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#222] mb-1">
                Rate
              </label>
              <InputWithValidation
                placeholder="₹10.00"
                className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
                name="taxRate"
                value={formData.taxRate}
                onChange={handleInputChange}
                error={formErrors.taxRate}
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="mt-4">
              <label className="block text-sm font-medium text-[#222] mb-1">
                Amount
              </label>
              <InputWithValidation
                placeholder="₹10.00"
                className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
                name="taxAmount"
                value={formData.taxAmount}
                onChange={handleInputChange}
                error={formErrors.taxAmount}
              />
            </div>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-[#222] mb-1">
            Sum of Other Amount
          </label>
          <div className="bg-[#F3F3F3] rounded-[9px] h-[48px] px-3 py-2 text-base text-[#222] flex items-center">
            <IndianRupee className="h-4 w-4 mr-1" /> {formData.sumOtherAmount}
          </div>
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

export default ItemPricing;
