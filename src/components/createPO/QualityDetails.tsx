import React, { useState, useEffect } from "react";
import { Button } from "../ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerTrigger,
} from "@/components/ui/drawer";
import DownCaretIcon from "@/components/ui/down-caret";
import { InputWithValidation } from "../ui/InputWithValidation";
import { useFormContext } from "@/hooks/formContext";
import { toast } from "@/hooks/use-toast";
import { useAppDispatch } from "@/store/hooks";
// import { updateQualityDetails } from "@/store/slices/purchaseOrderSlice";
import { updateErrorDetails } from "@/store/slices/errorSlice";
import { isMockMode } from "@/mock";

const QualityDetails = ({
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
    quantity: formValues.quantity || "",
    freeQuantity: formValues.freeQuantity || "",
  });

  const [unitsDrawer, setUnitsDrawer] = useState(false);
  const [selectedUnits, setSelectedUnits] = useState(formValues.units || "");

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

    if (selectedUnits) {
      setFieldValue("units", selectedUnits);
    }
  }, [formData, selectedUnits]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });

    setFieldValue(name, value);
    clearFieldError(name);
  };

  const getLabel = (
    val: string,
    optionsArray: { label: string; value: string }[]
  ) => {
    const found = optionsArray.find((opt) => opt.value === val);
    return found ? found.label : "";
  };

  const validateForm = () => {
    if (isMockMode) return true;
    let isValid = true;

    if (!formData.quantity.trim()) {
      setFieldError("quantity", "Quantity is required");
      isValid = false;
    }

    if (!selectedUnits) {
      setFieldError("units", "Units is required");
      isValid = false;
    }

    return isValid;
  };

  const handleNext = () => {
    if (validateForm()) {
      // Format data for redux store
      const qualityDetailsData = {
        quality: formData.quantity,
        specifications: "",
        certifications: [],
      };

      // Update redux store
      // dispatch(updateQualityDetails(qualityDetailsData));

      // Update item details with unit information
      const itemDetailsData = {
        items: [
          {
            id: "1",
            itemName: formValues.productDescription || "",
            quantity: parseFloat(formData.quantity) || 0,
            unit: selectedUnits,
            deliveryDate: formValues.deliveryDate || "",
          },
        ],
      };
      dispatch(
        updateErrorDetails({
          title: "Success",
          displayError: "Quality details saved successfully",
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
      quantity: "",
      freeQuantity: "",
    });

    setSelectedUnits("");

    // Clear form context
    setFieldValue("quantity", "");
    setFieldValue("freeQuantity", "");
    setFieldValue("units", "");
  };

  return (
    <div className="flex flex-col p-4 space-y-6 mt-28">
      <div className="space-y-4">
        <div>
          <label
            htmlFor="quantity"
            className="block text-sm font-medium text-[#222] mb-1"
          >
            Quantity<span className="text-red-500">*</span>
          </label>
          <InputWithValidation
            id="quantity"
            name="quantity"
            value={formData.quantity}
            onChange={handleInputChange}
            className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
            placeholder="Enter Quantity"
            error={formErrors.quantity}
          />
        </div>
        <div>
          <label
            htmlFor="freeQuantity"
            className="block text-sm font-medium text-[#222] mb-1"
          >
            Free Quantity
          </label>
          <InputWithValidation
            id="freeQuantity"
            name="freeQuantity"
            value={formData.freeQuantity}
            onChange={handleInputChange}
            className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
            placeholder="Enter Quantity"
            error={formErrors.freeQuantity}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[#222] mb-1">
            Units<span className="text-red-500">*</span>
          </label>
          <Drawer open={unitsDrawer} onOpenChange={setUnitsDrawer}>
            <DrawerTrigger asChild>
              <button
                type="button"
                className="bg-[#F3F3F3] w-full rounded-[9px] text-[#222] text-base border-none px-3 py-3 flex justify-between items-center"
                onClick={() => setUnitsDrawer(true)}
              >
                <span className={selectedUnits ? "" : "text-[#8E9196]"}>
                  {getLabel(selectedUnits, units) || "Select Units"}
                </span>
                <DownCaretIcon />
              </button>
            </DrawerTrigger>
            <DrawerContent className="max-h-[90vh] pb-4 bg-white">
              <div className="pt-4 px-4">
                <h3 className="text-lg text-[#222] font-semibold">Units</h3>
              </div>
              <div className="flex flex-col divide-y max-h-[70vh] overflow-y-auto mt-4">
                {units.map((option) => (
                  <DrawerClose asChild key={option.value}>
                    <button
                      type="button"
                      className="w-full text-left px-5 py-3 text-base text-[#222] bg-transparent hover:bg-[#f3f3f3] flex items-center justify-between"
                      onClick={() => {
                        setSelectedUnits(option.value);
                        setUnitsDrawer(false);
                        clearFieldError("units");
                      }}
                    >
                      <span>{option.label}</span>
                      {selectedUnits === option.value && (
                        <svg
                          width="28"
                          height="28"
                          viewBox="0 0 28 28"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <circle cx="14" cy="14" r="9" fill="#09A0DC" />
                          <path
                            d="M11.5 14.5L13.3 16.3L16.5 13"
                            stroke="white"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      )}
                    </button>
                  </DrawerClose>
                ))}
              </div>
            </DrawerContent>
          </Drawer>
          {formErrors.units && (
            <p className="text-red-500 text-xs mt-1">{formErrors.units}</p>
          )}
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

export default QualityDetails;
