import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { InputWithValidation } from "@/components/ui/InputWithValidation";
import CalendarModal from "@/components/ui/CalenderModel";
import { toast } from "@/hooks/use-toast";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { updatePurchaseInfo } from "@/store/slices/purchaseOrderSlice";
import { Calendar } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { useFormContext } from "@/hooks/formContext";

import { getTypeLabel } from "@/utils/utils";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerTrigger,
} from "../ui/drawer";
import DownCaretIcon from "../ui/down-caret";
import {
  ADDRESS_TYPE,
  PLACE_OF_SUPPLY,
  STATE_OPTIONS,
} from "@/constants/onboarding";
import { updateErrorDetails } from "@/store/slices/errorSlice";

const PurchaseInformation = ({
  activeStep,
  setActiveStep,
}: {
  activeStep: number;
  setActiveStep: React.Dispatch<React.SetStateAction<number>>;
}) => {
  const dispatch = useAppDispatch();
  const {
    formValues,
    formErrors,
    setFieldValue,
    setFieldError,
    clearFieldError,
  } = useFormContext();

  const [placeOfSupply, setPlaceOfSupply] = useState(false);
  const [selectedPlaceOfSupply, setSelectedPlaceOfSupply] = useState(
    formValues.placeOfSupply || ""
  );
  const [stateDrawer, setStateDrawer] = useState(false);
  const [selectedState, setSelectedState] = useState(formValues.state || "");
  const [addressTypeDrawer, setAddressTypeDrawer] = useState(false);
  const [selectedAddressType, setSelectedAddressType] = useState(
    formValues.addressType || ""
  );

  const purchaseInfo = useAppSelector(
    (state) => state.purchaseOrder.purchaseInformation
  );

  const [formData, setFormData] = useState({
    poNumber: formValues.poNumber || purchaseInfo.poNumber || "",
    orderDate: formValues.orderDate || purchaseInfo.orderDate || "",
    deliveryDate: formValues.deliveryDate || purchaseInfo.deliveryDate || "",
    supplierName: formValues.supplierName || purchaseInfo.supplierName || "",
    supplierCode: formValues.supplierCode || purchaseInfo.supplierCode || "",
    contactPerson: formValues.contactPerson || purchaseInfo.contactPerson || "",
    contactNumber: formValues.contactNumber || purchaseInfo.contactNumber || "",
    productAsService:
      formValues.productAsService === "true" ||
      purchaseInfo.productAsService ||
      false,
    placeOfSupply: selectedPlaceOfSupply || purchaseInfo.placeOfSupply || "",
    addressType: selectedAddressType || purchaseInfo.addressType || "",
    addressType1: formValues.addressType1 || purchaseInfo.addressType1 || "",
    addressType2: formValues.addressType2 || purchaseInfo.addressType2 || "",
    city: formValues.city || purchaseInfo.city || "",
    state: selectedState || purchaseInfo.state || "",
    country: formValues.country || purchaseInfo.country || "India",
    pinCode: formValues.pinCode || purchaseInfo.pinCode || "",
  });

  // Update form context when form data changes
  useEffect(() => {
    Object.entries(formData).forEach(([key, value]) => {
      if (key === "productAsService") {
        setFieldValue(key, value.toString());
      } else {
        setFieldValue(key, value.toString());
      }
    });
  }, [formData]);

  // Update local state when dropdowns change
  useEffect(() => {
    if (selectedPlaceOfSupply) {
      setFormData((prev) => ({
        ...prev,
        placeOfSupply: selectedPlaceOfSupply,
      }));
      setFieldValue("placeOfSupply", selectedPlaceOfSupply);
      clearFieldError("placeOfSupply");
    }

    if (selectedAddressType) {
      setFormData((prev) => ({ ...prev, addressType: selectedAddressType }));
      setFieldValue("addressType", selectedAddressType);
      clearFieldError("addressType");
    }

    if (selectedState) {
      setFormData((prev) => ({ ...prev, state: selectedState }));
      setFieldValue("state", selectedState);
      clearFieldError("state");
    }
  }, [selectedPlaceOfSupply, selectedAddressType, selectedState]);

  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [activeDate, setActiveDate] = useState<"orderDate" | "deliveryDate">(
    "orderDate"
  );

  const getStateLabel = (val: string) => {
    const found = STATE_OPTIONS.find((opt) => opt.value === val);
    return found ? found.label : "";
  };

  const getAddressLabel = (val: string) => {
    const found = ADDRESS_TYPE.find((opt) => opt.value === val);
    return found ? found.label : "";
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });

    setFieldValue(name, value);
    clearFieldError(name);
  };

  const openCalendar = (dateField: "orderDate" | "deliveryDate") => {
    setActiveDate(dateField);
    setIsCalendarOpen(true);
  };

  const handleDateSelect = (date: Date) => {
    const formattedDate = date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    });

    setFormData({
      ...formData,
      [activeDate]: formattedDate,
    });

    setFieldValue(activeDate, formattedDate);
    clearFieldError(activeDate);
  };

  const validateForm = () => {
    let isValid = true;

    if (!formData.poNumber.trim()) {
      setFieldError("poNumber", "PO Number is required");
      isValid = false;
    }

    if (!formData.orderDate) {
      setFieldError("orderDate", "Order date is required");
      isValid = false;
    }

    if (!formData.deliveryDate) {
      setFieldError("deliveryDate", "Delivery date is required");
      isValid = false;
    }

    if (!formData.placeOfSupply) {
      setFieldError("placeOfSupply", "Place of Supply is required");
      isValid = false;
    }

    if (!formData.addressType) {
      setFieldError("addressType", "Address Type is required");
      isValid = false;
    }

    if (!formData.addressType1.trim()) {
      setFieldError("addressType1", "Address Type 1 is required");
      isValid = false;
    }

    if (!formData.city.trim()) {
      setFieldError("city", "City is required");
      isValid = false;
    }

    if (!formData.state) {
      setFieldError("state", "State is required");
      isValid = false;
    }

    if (!formData.pinCode.trim()) {
      setFieldError("pinCode", "PIN Code is required");
      isValid = false;
    }

    return isValid;
  };

  const handleNext = () => {
    if (validateForm()) {
      dispatch(updatePurchaseInfo(formData));
      dispatch(
        updateErrorDetails({
          title: "Success",
          displayError: "Purchase information saved successfully",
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
      poNumber: "",
      orderDate: "",
      deliveryDate: "",
      supplierName: "",
      supplierCode: "",
      contactPerson: "",
      contactNumber: "",
      productAsService: false,
      placeOfSupply: "",
      addressType: "",
      addressType1: "",
      addressType2: "",
      city: "",
      state: "",
      country: "India",
      pinCode: "",
    });

    // Clear form context as well
    Object.keys(formData).forEach((key) => {
      setFieldValue(key, "");
    });

    setSelectedPlaceOfSupply("");
    setSelectedAddressType("");
    setSelectedState("");
  };

  return (
    <div className="px-4 py-2 mt-20">
      {/* Purchase Information Form */}
      <div className="space-y-4 py-4">
        {/* PO Number */}
        <div>
          <label className="block mb-1 text-sm font-medium">
            PO Number<span className="text-[#ea384c]">*</span>
          </label>
          <InputWithValidation
            className="bg-[#f3f3f3] h-12 text-sm border-none placeholder:text-[#8E9196]"
            placeholder="Enter PO Number"
            name="poNumber"
            value={formData.poNumber}
            onChange={handleInputChange}
            error={formErrors.poNumber}
          />
        </div>

        {/* Product as a Service */}
        <div className="flex items-center space-x-2">
          <Checkbox
            id="productAsService"
            checked={formData.productAsService}
            onCheckedChange={(checked) => {
              const isChecked = checked === true;
              setFormData({
                ...formData,
                productAsService: isChecked,
              });
              setFieldValue("productAsService", isChecked.toString());
            }}
          />
          <label htmlFor="productAsService" className="text-sm font-medium">
            Product as a Service<span className="text-[#ea384c]">*</span>
          </label>
        </div>

        {/* Order Date */}
        <div>
          <label className="block mb-1 text-sm font-medium">
            Order Date<span className="text-[#ea384c]">*</span>
          </label>
          <div className="relative">
            <InputWithValidation
              className="bg-[#f3f3f3] h-12 text-sm border-none placeholder:text-[#8E9196] pr-10"
              placeholder="Select Order Date"
              name="orderDate"
              value={formData.orderDate}
              readOnly
              onClick={() => openCalendar("orderDate")}
              error={formErrors.orderDate}
            />
            <button
              type="button"
              className="absolute right-3 top-1/2 -translate-y-1/2"
              onClick={() => openCalendar("orderDate")}
            >
              <Calendar className="h-5 w-5 text-[#09A0DC]" />
            </button>
          </div>
        </div>

        {/* Delivery Date */}
        <div>
          <label className="block mb-1 text-sm font-medium">
            Delivery Date<span className="text-[#ea384c]">*</span>
          </label>
          <div className="relative">
            <InputWithValidation
              className="bg-[#f3f3f3] h-12 text-sm border-none placeholder:text-[#8E9196] pr-10"
              placeholder="Select Delivery Date"
              name="deliveryDate"
              value={formData.deliveryDate}
              readOnly
              onClick={() => openCalendar("deliveryDate")}
              error={formErrors.deliveryDate}
            />
            <button
              type="button"
              className="absolute right-3 top-1/2 -translate-y-1/2"
              onClick={() => openCalendar("deliveryDate")}
            >
              <Calendar className="h-5 w-5 text-[#09A0DC]" />
            </button>
          </div>
        </div>

        {/* Place of Supply */}
        <div>
          <label className="block mb-1 text-[15px] font-semibold text">
            Place of Supply<span className="text-[#ea384c]">*</span>
          </label>
          <Drawer open={placeOfSupply} onOpenChange={setPlaceOfSupply}>
            <DrawerTrigger asChild>
              <button
                type="button"
                className="bg-[#F3F3F3] w-full rounded-[9px] text-[#222] text-base border-none px-3 py-3 flex justify-between items-center"
                onClick={() => setPlaceOfSupply(true)}
              >
                <span className={selectedPlaceOfSupply ? "" : "text-[#8E9196]"}>
                  {getTypeLabel(selectedPlaceOfSupply, PLACE_OF_SUPPLY) ||
                    "Select Place of Supply"}
                </span>
                <DownCaretIcon />
              </button>
            </DrawerTrigger>
            <DrawerContent className="max-h-[90vh] pb-4 bg-white">
              <h3 className="text-lg text-[#222] font-semibold px-4 pt-4">
                Place of Supply
              </h3>
              <div className="flex flex-col divide-y max-h-[70vh] overflow-y-auto mt-2">
                {PLACE_OF_SUPPLY.map((option) => (
                  <DrawerClose asChild key={option.value}>
                    <button
                      type="button"
                      className="w-full text-left px-5 py-3 text-base text-[#222] bg-transparent hover:bg-[#f3f3f3] flex items-center justify-between"
                      onClick={() => {
                        setSelectedPlaceOfSupply(option.value);
                        setPlaceOfSupply(false);
                      }}
                    >
                      <span>{option.label}</span>
                      {selectedPlaceOfSupply === option.value && (
                        <svg
                          width="28"
                          height="28"
                          className="text-[#09A0DC]"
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
          {formErrors.placeOfSupply && (
            <p className="text-red-500 text-xs mt-1">
              {formErrors.placeOfSupply}
            </p>
          )}
        </div>

        {/* Address Type */}
        <div>
          <div className="flex justify-between">
            <label className="block mb-1 text-[15px] font-semibold">
              Address Type<span className="text-[#ea384c] ml-1">*</span>
            </label>
          </div>
          <Drawer open={addressTypeDrawer} onOpenChange={setAddressTypeDrawer}>
            <DrawerTrigger asChild>
              <button
                type="button"
                className="bg-[#F3F3F3] w-full rounded-[9px] text-[#222] text-base border-none px-3 py-3 flex justify-between items-center"
                onClick={() => setAddressTypeDrawer(true)}
              >
                <span className={selectedAddressType ? "" : "text-[#8E9196]"}>
                  {getAddressLabel(selectedAddressType) ||
                    "Select Address Type"}
                </span>
                <DownCaretIcon />
              </button>
            </DrawerTrigger>
            <DrawerContent className="max-h-[90vh] pb-4 bg-white">
              <h3 className="text-lg text-[#222] font-semibold px-4 pt-4">
                Select Address Type
              </h3>
              <div className="flex flex-col divide-y max-h-[70vh] overflow-y-auto mt-2">
                {ADDRESS_TYPE.map((option) => (
                  <DrawerClose asChild key={option.value}>
                    <button
                      type="button"
                      className="w-full text-left px-5 py-3 text-base text-[#222] bg-transparent hover:bg-[#f3f3f3] flex items-center justify-between"
                      onClick={() => {
                        setSelectedAddressType(option.value);
                        setAddressTypeDrawer(false);
                      }}
                    >
                      <span>{option.label}</span>
                      {selectedAddressType === option.value && (
                        <svg
                          width="28"
                          height="28"
                          className="text-[#09A0DC]"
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
          {formErrors.addressType && (
            <p className="text-red-500 text-xs mt-1">
              {formErrors.addressType}
            </p>
          )}
        </div>

        {/* Address Type 1 */}
        <div>
          <label className="block mb-1 text-sm font-medium">
            Address Type 1<span className="text-[#ea384c]">*</span>
          </label>
          <InputWithValidation
            className="bg-[#f3f3f3] h-12 text-sm border-none placeholder:text-[#8E9196]"
            placeholder="Enter Address Type 1"
            name="addressType1"
            value={formData.addressType1}
            onChange={handleInputChange}
            error={formErrors.addressType1}
          />
        </div>

        {/* Address Type 2 */}
        <div>
          <label className="block mb-1 text-sm font-medium">
            Address Type 2
          </label>
          <InputWithValidation
            className="bg-[#f3f3f3] h-12 text-sm border-none placeholder:text-[#8E9196]"
            placeholder="Enter Address Type 2"
            name="addressType2"
            value={formData.addressType2}
            onChange={handleInputChange}
          />
        </div>

        {/* City */}
        <div>
          <label className="block mb-1 text-sm font-medium">
            City<span className="text-[#ea384c]">*</span>
          </label>
          <InputWithValidation
            className="bg-[#f3f3f3] h-12 text-sm border-none placeholder:text-[#8E9196]"
            placeholder="Please Enter City"
            name="city"
            value={formData.city}
            onChange={handleInputChange}
            error={formErrors.city}
          />
        </div>

        {/* State */}
        <div>
          <label className="block mb-1 text-[15px] font-semibold">
            State<span className="text-[#ea384c] ml-1">*</span>
          </label>
          <Drawer open={stateDrawer} onOpenChange={setStateDrawer}>
            <DrawerTrigger asChild>
              <button
                type="button"
                className="bg-[#F3F3F3] w-full rounded-[9px] text-[#222] text-base border-none px-3 py-3 flex justify-between items-center"
                onClick={() => setStateDrawer(true)}
              >
                <span className={selectedState ? "" : "text-[#8E9196]"}>
                  {getStateLabel(selectedState) || "Select State"}
                </span>
                <DownCaretIcon />
              </button>
            </DrawerTrigger>
            <DrawerContent className="max-h-[90vh] pb-4 bg-white">
              <h3 className="text-lg text-[#222] font-semibold px-4 pt-4">
                Select State
              </h3>
              <div className="flex flex-col divide-y max-h-[70vh] overflow-y-auto mt-2">
                {STATE_OPTIONS.map((option) => (
                  <DrawerClose asChild key={option.value}>
                    <button
                      type="button"
                      className="w-full text-left px-5 py-3 text-base text-[#222] bg-transparent hover:bg-[#f3f3f3] flex items-center justify-between"
                      onClick={() => {
                        setSelectedState(option.value);
                        setStateDrawer(false);
                      }}
                    >
                      <span>{option.label}</span>
                      {selectedState === option.value && (
                        <svg
                          width="28"
                          height="28"
                          className="text-[#09A0DC]"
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
          {formErrors.state && (
            <p className="text-red-500 text-xs mt-1">{formErrors.state}</p>
          )}
        </div>

        {/* Country */}
        <div>
          <label className="block mb-1 text-sm font-medium">Country</label>
          <InputWithValidation
            className="bg-[#f3f3f3] h-12 text-sm border-none placeholder:text-[#8E9196]"
            placeholder="India"
            name="country"
            value={formData.country}
            onChange={handleInputChange}
            readOnly
          />
        </div>

        {/* PIN Code */}
        <div>
          <label className="block mb-1 text-sm font-medium">
            PIN Code<span className="text-[#ea384c]">*</span>
          </label>
          <InputWithValidation
            className="bg-[#f3f3f3] h-12 text-sm border-none placeholder:text-[#8E9196]"
            placeholder="Please Enter PIN Code"
            name="pinCode"
            value={formData.pinCode}
            onChange={handleInputChange}
            error={formErrors.pinCode}
          />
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

      {/* Calendar Modal */}
      <CalendarModal
        isOpenModel={isCalendarOpen}
        closeModal={() => setIsCalendarOpen(false)}
        onDateSelect={handleDateSelect}
      />
    </div>
  );
};

export default PurchaseInformation;
