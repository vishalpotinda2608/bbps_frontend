import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { InputWithValidation } from "@/components/ui/InputWithValidation";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  setError,
  updatePurchaseInfo,
} from "@/store/slices/purchaseOrderSlice";
import { CalendarIcon } from "lucide-react";
import { useFormContext } from "@/hooks/formContext";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Calendar } from "@/components/ui/calendar";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerTitle,
  DrawerTrigger,
} from "../ui/drawer";
import DownCaretIcon from "../ui/down-caret";
import {
  ADDRESS_TYPE,
  PLACE_OF_SUPPLY,
  STATE_OPTIONS,
} from "@/constants/onboarding";
import { updateErrorDetails } from "@/store/slices/errorSlice";
import { cn } from "@/lib/utils";
import BBPSNPSTFooter from "@/utils/BBPSNPSTFooter";
import stateCityService, { PincodeRes } from "@/services/stateCityService";
import SingleDatePicker from "../ui/SingleDatePicker";
import { Title } from "@radix-ui/react-toast";
import { CIRCLE_CHECK } from "@/constants/images";

const formatDateToISO = (dateStr) => {
  if (!dateStr) return null;

  if (/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
    return dateStr;
  }

  if (/^\d{2}\/\d{2}\/\d{4}$/.test(dateStr)) {
    const [day, month, year] = dateStr.split("/");
    return `${year}-${month}-${day}`;
  }

  return null;
};

const formatLocationName = (text) => {
  if (!text) return "";

  return text
    .replace(/_/g, " ")
    .toLowerCase()
    .replace(/\b\w/g, (char) => char.toUpperCase());
};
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

  const purchaseInfo: any = useAppSelector((state) => state.purchaseOrder);

  console.log(purchaseInfo);

  // Initialize dropdown states with Redux store values if available
  const [selectedPlaceOfSupply, setSelectedPlaceOfSupply] = useState(
    formValues.placeOfSupply ||
      purchaseInfo.purchaseOrder.buyerDetails.placeOfSupply ||
      "",
  );
  const [selectedAddressType, setSelectedAddressType] = useState(
    formValues.addressType ||
      purchaseInfo.purchaseOrder.addressDetails[0]?.addressType ||
      purchaseInfo?.purchaseOrder?.buyerDetails?.address?.type ||
      "",
  );
  const [selectedState, setSelectedState] = useState(
    formValues.state ||
      purchaseInfo.purchaseOrder.addressDetails[0]?.address.state ||
      purchaseInfo?.purchaseOrder?.buyerDetails?.address?.state ||
      null,
  );

  // Initialize formData with Redux store values prioritized
  const [formData, setFormData] = useState({
    poNumber:
      formValues.poNumber || purchaseInfo.purchaseOrder.buyerPONumber || "",
    orderDate:
      formValues.orderDate ||
      formatDateToISO(purchaseInfo.purchaseOrder.orderDate) ||
      "",
    deliveryDate:
      formValues.deliveryDate ||
      formatDateToISO(purchaseInfo.purchaseOrder.deliveryDate) ||
      "",
    placeOfSupply:
      formValues.placeOfSupply ||
      purchaseInfo.purchaseOrder.buyerDetails.placeOfSupply ||
      selectedPlaceOfSupply ||
      "",
    addressType:
      formValues.addressType ||
      purchaseInfo.purchaseOrder.addressDetails[0]?.addressType ||
      purchaseInfo.purchaseOrder.buyerDetails.address.type ||
      selectedAddressType ||
      "",
    addressType1:
      formValues.addressType1 ||
      purchaseInfo.purchaseOrder.addressDetails[0]?.address.addressLine1 ||
      purchaseInfo.purchaseOrder.buyerDetails.address.addressLine1 ||
      "",
    addressType2:
      formValues.addressType2 ||
      purchaseInfo.purchaseOrder.addressDetails[0]?.address.addressLine2 ||
      purchaseInfo.purchaseOrder.buyerDetails.address.addressLine2 ||
      "",
    city:
      formValues.city ||
      purchaseInfo.purchaseOrder.addressDetails[0]?.address.city ||
      purchaseInfo.purchaseOrder.buyerDetails.address.city ||
      "",
    state:
      formValues.state ||
      purchaseInfo.purchaseOrder.addressDetails[0]?.address.state ||
      formatLocationName(
        purchaseInfo.purchaseOrder.buyerDetails.address.state,
      ) ||
      selectedState ||
      "",
    country:
      formValues.country ||
      purchaseInfo.purchaseOrder.addressDetails[0]?.address.country ||
      purchaseInfo.purchaseOrder.buyerDetails.address.country ||
      "INDIA",
    pinCode:
      formValues.pinCode ||
      purchaseInfo.purchaseOrder.addressDetails[0]?.address.pincode ||
      purchaseInfo.purchaseOrder.buyerDetails.address.pincode ||
      "",
  });

  const [placeOfSupplyDrawer, setPlaceOfSupplyDrawer] = useState(false);
  const [stateDrawer, setStateDrawer] = useState(false);
  const [addressTypeDrawer, setAddressTypeDrawer] = useState(false);
  const [fetchCities, setFetchCities] = useState([]);
  const [cityDrawer, setCityDrawer] = useState(false);
  const [citySearch, setCitySearch] = useState("");
  const [isValidPincode, setIsValidPincode] = useState(false);

  const [datePickerOpen, setDatePickerOpen] = useState(false);
  const [activeDate, setActiveDate] = useState<"orderDate" | "deliveryDate">(
    "orderDate",
  );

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

  const getStateLabel = (val: string) => {
    const found = STATE_OPTIONS.find((opt) => opt.value === val);
    return found ? found.label : "";
  };

  const getAddressLabel = (val: string) => {
    const found = ADDRESS_TYPE.find((opt) => opt.value === val);
    return found ? found.label : "";
  };

  const getPlaceOfSupplyLabel = (val: string) => {
    const found = PLACE_OF_SUPPLY.find((opt) => opt.value === val);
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

  const handleSingleDateSelect = (date: Date) => {
    const formatted = [
      date.getFullYear(),
      String(date.getMonth() + 1).padStart(2, "0"),
      String(date.getDate()).padStart(2, "0"),
    ].join("-");

    setFormData((prev) => ({
      ...prev,
      [activeDate]: formatted,
    }));

    setFieldValue(activeDate, formatted);
    clearFieldError(activeDate);
    setDatePickerOpen(false);
  };

  const validateForm = () => {
    let isValid = true;

    // if (!formData.poNumber.trim()) {
    //   setFieldError("poNumber", "PO Number is required");
    //   isValid = false;
    // }

    console.log(formData);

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

    if (!selectedState) {
      setFieldError("state", "State is required");
      isValid = false;
    }

    if (!formData.pinCode.trim() || formData.pinCode.length < 6) {
      console.log(formData.pinCode.length);
      formData.pinCode == "" &&
        setFieldError("pinCode", "PIN Code is required");
      (formData.pinCode.length < 6 && formData.pinCode.length > 0) &&
        setFieldError("pinCode", "PIN Code must be 6 digits");
      isValid = false;
    }

    return isValid;
  };

  const handleNext = () => {
    console.log(formData);
    const payload = {
      ...formData,
      state: selectedState,
    };

    if (validateForm() && isValidPincode) {
      dispatch(updatePurchaseInfo(payload));
      dispatch(
        updateErrorDetails({
          title: "Success",
          displayError: "Purchase information saved successfully",
          success: true,
        }),
      );
      setActiveStep(activeStep + 1);
    } else {
      dispatch(
        updateErrorDetails({
          title: "Validation Error",
          displayError: "Please enter all required and valid details.",
          success: false,
        }),
      );
    }
  };

  const handleClear = () => {
    setFormData({
      poNumber: "",
      orderDate: "",
      deliveryDate: "",
      placeOfSupply: "",
      addressType: "",
      addressType1: "",
      addressType2: "",
      city: "",
      state: "",
      country: "INDIA",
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

  // State and city api

  useEffect(() => {
    if (selectedState != "") {
      setFetchCities([]);
      setFormData({
        ...formData,
        city: "",
        pinCode: "",
      });
      clearFieldError("city");
      clearFieldError("pinCode");
      getBuyerDetails();

    }
  }, [selectedState]);

  const getBuyerDetails = async () => {
    console.log(selectedState);
    try {
      const response: any = await stateCityService.getCityByState(
        "India",
        selectedState,
      );

      const cities = response.data.map((city) => {
        return { value: city, label: city };
      });
      setFetchCities(cities);

      const valueCity =
        purchaseInfo?.purchaseOrder?.addressDetails[0]?.address?.city;
      const valuePincode =
        purchaseInfo?.purchaseOrder?.addressDetails[0]?.address?.pincode;
      const cityIndex = cities.findIndex((c) => c.value == valueCity);
      console.log(cityIndex);
      console.log(cityIndex !== -1);
      if (cityIndex !== -1) {
        setFormData({ ...formData, city: valueCity, pinCode: valuePincode });
        clearFieldError("city");
      }

      console.log(formData);

      if (cities.length == 0) {
        setFieldError("city", "City is required");
      }
    } catch (error) {
      console.error("Error fetching  details:", error);
    }
  };

  const filteredCities = fetchCities.filter((city) =>
    city.label.toLowerCase().includes(citySearch.toLowerCase()),
  );

  const validatePincode = async (e) => {
    const val: string = e.target.value;
    if (/^\d*$/.test(val)) {
      handleInputChange(e);

      // if (val.length === 6) {
      //   try {
      //     const isValid: boolean = await stateCityService.validatePincode(
      //       val,
      //       formData.city,
      //     );
      //     if (isValid) {
      //       setIsValidPincode(true);
      //     } else {
      //       setFieldError("pinCode", `PIN Code does not match ${formData.city}.`);
      //       setIsValidPincode(false);
      //     }
      //   } catch (err) {
      //     setIsValidPincode(false);
      //       setFieldError("pinCode", `PIN Code does not match ${formData.city}.`);
      //   }
      // } else {
      //   setIsValidPincode(false);
      // }
    }
  };

  return (
    <div className="flex flex-col gap-5 bg-[#fff] p-6 flex-1 mx-4  rounded-[10px]  mt-28 mb-[150px]  ">
      {/* Purchase Information Form */}
      <div className="space-y-2 py-4 ">
        {/* Order Date */}
        <div>
          <label className="block mb-2 text-base font-medium text-[#222]">
            Order Date<span className="text-[#ea384c]">*</span>
          </label>

          <Button
            type="button"
            variant="outline"
            className={cn(
              "w-full text-left h-[48px] px-5 py-3 rounded-[8px] border-none text-base bg-[#f3f3f3] flex items-center justify-between",
              !formData.orderDate && "text-[#8E9196]",
            )}
            onClick={() => {
              setActiveDate("orderDate");
              setDatePickerOpen(true);
            }}
          >
            {formData.orderDate || "Select Order Date"}
            <CalendarIcon className="h-4 w-4 text-[#09A0DC]" />
          </Button>

          {formErrors.orderDate && (
            <p className="text-[#ea384c] text-sm mt-1">
              {formErrors.orderDate}
            </p>
          )}
        </div>

        {/* Delivery Date */}
        <div>
          <label className="block mb-2 text-base font-medium text-[#222]">
            Delivery Date<span className="text-[#ea384c]">*</span>
          </label>

          <Button
            type="button"
            variant="outline"
            className={cn(
              "w-full text-left h-[48px] px-5 py-3 rounded-[8px] border-none text-base bg-[#f3f3f3] flex items-center justify-between",
              !formData.deliveryDate && "text-[#8E9196]",
            )}
            onClick={() => {
              setActiveDate("deliveryDate");
              setDatePickerOpen(true);
            }}
          >222211
            {formData.deliveryDate || "Select Delivery Date"}
            <CalendarIcon className="h-4 w-4 text-[#09A0DC]" />
          </Button>

          {formErrors.deliveryDate && (
            <p className="text-[#ea384c] text-sm mt-1">
              {formErrors.deliveryDate}
            </p>
          )}
        </div>

        {/* Place of Supply */}
        <div>
          <label className="block mb-1 text-[15px] font-semibold">
            Place of Supply<span className="text-[#ea384c]">*</span>
          </label>
          <Drawer
            open={placeOfSupplyDrawer}
            onOpenChange={setPlaceOfSupplyDrawer}
          >
            <DrawerTrigger asChild>
              <button
                type="button"
                className="bg-[#F3F3F3] w-full rounded-[9px] text-[#222] text-base border-none px-3 py-3 flex justify-between items-center"
                onClick={() => setPlaceOfSupplyDrawer(true)}
              >
                <span className={selectedPlaceOfSupply ? "" : "text-[#8E9196]"}>
                  {getPlaceOfSupplyLabel(selectedPlaceOfSupply) ||
                    "Select Place of Supply"}
                </span>
                <DownCaretIcon />
              </button>
            </DrawerTrigger>
            <DrawerContent className="max-h-[90vh] pb-4 bg-[#fff]">
              <DrawerTitle></DrawerTitle>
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
                        setPlaceOfSupplyDrawer(false);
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
            <DrawerContent className="max-h-[90vh] pb-4 bg-[#fff]">
              <DrawerTitle></DrawerTitle>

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
            minLength={0}
            maxLength={256}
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
            minLength={0}
            maxLength={256}
          />
        </div>

        {/* Country */}
        <div>
          <label className="block mb-1 text-sm font-medium">Country</label>
          <InputWithValidation
            className="bg-[#f3f3f3] h-12 text-sm border-none placeholder:text-[#8E9196]"
            placeholder="INDIA"
            name="country"
            value={formData.country}
            onChange={handleInputChange}
            readOnly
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
            <DrawerContent className="max-h-[90vh] pb-4 bg-[#fff]">
              <DrawerTitle></DrawerTitle>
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

        {/* City */}
        <div>
          <label className="block mb-1 text-[15px] font-semibold">
            City<span className="text-[#ea384c] ml-1">*</span>
          </label>

          <Drawer open={cityDrawer} onOpenChange={setCityDrawer}>
            <DrawerTrigger asChild>
              <button
                type="button"
                className="bg222211-[#F3F3F3] w-full rounded-[9px] text-[#222] text-base border-none px-3 py-3 flex justify-between items-center"
                onClick={() => setCityDrawer(true)}
              >
                <span className={formData.city ? "" : "text-[#8E9196]"}>
                  {formData.city || "Select City"}
                </span>
                <DownCaretIcon />
              </button>
            </DrawerTrigger>

            <DrawerContent className="max-h-[80vh] min-h-[80vh] pb-4 bg-[#fff]">
              <DrawerTitle></DrawerTitle>
              <h3 className="text-lg font-semibold px-4 pt-4">Select City</h3>

              {/* 🔍 Search */}
              <div className="px-4 mt-3">
                <input
                  type="text"
                  placeholder="Search city"
                  value={citySearch}
                  onChange={(e) => setCitySearch(e.target.value)}
                  className="w-full h-11 px-3 rounded-md bg-[#F3F3F3] text-sm outline-none"
                />
              </div>

              {/* City List */}
              <div className="flex flex-col divide-y max-h-[60vh] overflow-y-auto mt-3">
                {filteredCities.length ? (
                  filteredCities.map((city) => (
                    <DrawerClose asChild key={city.value}>
                      <button
                        type="button"
                        className="w-full px-5 py-3 text-left flex justify-between items-center hover:bg-[#f3f3f3]"
                        onClick={() => {
                          setFormData((prev) => ({
                            ...prev,
                            city: city.label,
                            pinCode:''
                          }));

                          setFieldValue("city", city.label);
                          clearFieldError("city");

                          setCityDrawer(false);
                          setCitySearch("");
                        }}
                      >
                        <span>{city.label}</span>

                        {formData.city === city.label && (
                          <svg width="28" height="28" viewBox="0 0 28 28">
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
                  ))
                ) : (
                  <p className="text-center text-sm text-[#8E9196] py-4">
                    No city found
                  </p>
                )}
              </div>
            </DrawerContent>
          </Drawer>

          {formErrors.city && (
            <p className="text-red-500 text-xs mt-1">{formErrors.city}</p>
          )}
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
            onChange={(e) => validatePincode(e)}
            error={formErrors.pinCode}
            minLength={6}
            maxLength={6}
            pattern="\d{6}"
          />
          {/* ✅ Success Message */}
          {formData.pinCode.length === 6 && isValidPincode && (
            <p className="flex items-center justify-start text-green-600">
              <img className="h-4 w-4 mr-1" src={CIRCLE_CHECK} alt="status" />
              PIN Code is valid.
            </p>
          )}
        </div>
      </div>

      {datePickerOpen && (
        <SingleDatePicker
          isModalOpen={datePickerOpen}
          onClose={() => setDatePickerOpen(false)}
          onDateSelect={handleSingleDateSelect}
          minDate={new Date()}
        />
      )}

      {/* Buttons */}
      <div className="flex  fixed bottom-[45px] left-0 gap-4 px-5 py-4  bg-[#79D0B7] justify-center w-[100%]">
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
          {!purchaseInfo.isEdit ? "Save" : "Update"} & Proceed
        </Button>
      </div>
      <BBPSNPSTFooter />
    </div>
  );
};

export default PurchaseInformation;
