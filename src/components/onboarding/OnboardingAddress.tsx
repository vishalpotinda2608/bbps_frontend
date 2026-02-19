import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerTrigger,
  DrawerContent,
  DrawerClose,
  DrawerTitle,
} from "@/components/ui/drawer";
import DownCaretIcon from "@/components/ui/down-caret";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { updateAddress, setCurrentStep } from "@/store/slices/onboardingSlice";
import { ValidatedInput } from "../ui/validated-input";
import { PIN_REGEX } from "@/constants/regex";
import onBoardingService from "@/services/onBoardingService";
import { updateErrorDetails } from "@/store/slices/errorSlice";
import { updateLoadingDetails } from "@/store/slices/LoadingSlice";
import BBPSNPSTFooter from "@/utils/BBPSNPSTFooter";
import stateCityService from "@/services/stateCityService";
import { CIRCLE_CHECK } from "@/constants/images";

const addressTypes = [
  { value: "REGISTERED_ADDRESS", label: "REGISTERED ADDRESS" },
  { value: "CORPORATE_OFFICE", label: "CORPORATE OFFICE" },
  { value: "BRANCH_OFFICE", label: "BRANCH OFFICE" },
  { value: "HEAD_OFFICE", label: "HEAD OFFICE" },
  { value: "OTHER", label: "OTHER" },
];

const requiredVals = [
  "addressLine1",
  "city",
  "pincode",
  "selectedAddressType",
  "selectedState",
];

const stateOptions = [
  {
    label: "ANDAMAN AND NICOBAR ISLANDS",
    value: "ANDAMAN AND NICOBAR ISLANDS",
  },
  { label: "ANDHRA PRADESH", value: "ANDHRA PRADESH" },
  { label: "ARUNACHAL PRADESH", value: "ARUNACHAL PRADESH" },
  { label: "ASSAM", value: "ASSAM" },
  { label: "BIHAR", value: "BIHAR" },
  { label: "CHANDIGARH", value: "CHANDIGARH" },
  { label: "CHHATTISGARH", value: "CHHATTISGARH" },
  { label: "DADRA AND NAGAR HAVELI", value: "DADRA AND NAGAR HAVELI" },
  { label: "DAMAN AND DIU", value: "DAMAN AND DIU" },
  { label: "DELHI", value: "DELHI" },
  { label: "GOA", value: "GOA" },
  { label: "GUJARAT", value: "GUJARAT" },
  { label: "HARYANA", value: "HARYANA" },
  { label: "HIMACHAL PRADESH", value: "HIMACHAL PRADESH" },
  { label: "JAMMU AND KASHMIR", value: "JAMMU AND KASHMIR" },
  { label: "JHARKHAND", value: "JHARKHAND" },
  { label: "KARNATAKA", value: "KARNATAKA" },
  { label: "KERALA", value: "KERALA" },
  { label: "LADAKH", value: "LADAKH" },
  { label: "LAKSHADWEEP", value: "LAKSHADWEEP" },
  { label: "MADHYA PRADESH", value: "MADHYA PRADESH" },
  { label: "MAHARASHTRA", value: "MAHARASHTRA" },
  { label: "MANIPUR", value: "MANIPUR" },
  { label: "MEGHALAYA", value: "MEGHALAYA" },
  { label: "MIZORAM", value: "MIZORAM" },
  { label: "NAGALAND", value: "NAGALAND" },
  { label: "ODISHA", value: "ODISHA" },
  { label: "PUDUCHERRY", value: "PUDUCHERRY" },
  { label: "PUNJAB", value: "PUNJAB" },
  { label: "RAJASTHAN", value: "RAJASTHAN" },
  { label: "SIKKIM", value: "SIKKIM" },
  { label: "TAMIL NADU", value: "TAMIL NADU" },
  { label: "TELANGANA", value: "TELANGANA" },
  { label: "TRIPURA", value: "TRIPURA" },
  { label: "UTTAR PRADESH", value: "UTTAR PRADESH" },
  { label: "UTTARAKHAND", value: "UTTARAKHAND" },
  { label: "WEST BENGAL", value: "WEST BENGAL" },
];

const getStateLabel = (val: string) => {
  const found = stateOptions.find((opt) => opt.value === val);
  return found ? found.label : "";
};

const getAddressLabel = (val: string) => {
  const found = addressTypes.find((opt) => opt.value === val);
  return found ? found.label : "";
};

const OnboardingAddress = ({
  activeStep,
  setActiveStep,
}: {
  activeStep: number;
  setActiveStep: (step: number) => void;
}) => {
  const dispatch = useAppDispatch();
  const { businessDetails, address } = useAppSelector(
    (state) => state.onboarding,
  );

  console.log(address);
  const [stateDrawer, setStateDrawer] = React.useState(false);
  const [selectedState, setSelectedState] = React.useState(address.state || "");
  const [addressTypeDrawer, setAddressTypeDrawer] = React.useState(false);
  const [selectedAddressType, setSelectedAddressType] = React.useState(
    address.addressType || "",
  );
  const [notShowSubm, setNotShowSubm] = React.useState(true);
  const [formVals, setFormVals] = React.useState({
    addressType: address.addressType || "",
    addressLine1: address.addressLine1 || "",
    addressLine2: address.addressLine2 || "",
    city: address.city || "",
    state: address.state || "",
    country: address.country || "India",
    pincode: address.pincode || "",
  });

  const [error, setError] = React.useState([]);

  const [fetchCities, setFetchCities] = useState([]);
  const [cityDrawer, setCityDrawer] = useState(false);
  const [citySearch, setCitySearch] = useState("");
  const [city, setCity] = useState(address.city);
  const [isValidPincode, setIsValidPincode] = useState(false);

  useEffect(() => {
    if (
      formVals.addressLine1 == "" ||
      formVals.city == "" ||
      formVals.pincode == "" ||
      selectedAddressType == "" ||
      selectedState == ""
    ) {
      setError(() =>
        requiredVals.filter(
          (valu) =>
            formVals[valu] == "" ||
            (valu == "selectedAddressType" && selectedAddressType == "") ||
            (valu == "selectedState" && selectedState == ""),
        ),
      );
    }
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setNotShowSubm(true);
    setFormVals((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleClear = () => {
    setError(requiredVals);
    setNotShowSubm(true);
    setFormVals({
      addressType: "",
      addressLine1: "",
      addressLine2: "",
      city: "",
      state: "",
      country: "India",
      pincode: "",
    });
    setSelectedState("");
    setSelectedAddressType("");
  };

  const isError = (fieldName: string) => {
    if (!error.find((val) => val == fieldName)) {
      setError((prevVal) => [...prevVal, fieldName]);
    }
  };

  const removError = (fileName: string) => {
    if (error.find((val) => val == fileName)) {
      setError((preVal) => preVal.filter((val) => val != fileName));
    }
  };

  const handleContinue = async (e: React.FormEvent) => {
    e.preventDefault();

    console.log();

    try {
      dispatch(updateLoadingDetails({ isLoading: true }));
      updateErrorDetails({ title: null, displayError: null, success: null });

      const res = await onBoardingService.addAddressDetails({
        businessId: businessDetails.businessId,
        addressType: selectedAddressType,
        addressLine1: formVals.addressLine1,
        addressLine2: formVals.addressLine2,
        city: formVals.city,
        state: selectedState.toLocaleUpperCase(),
        country: formVals.country.toLocaleUpperCase(),
        pincode: formVals.pincode,
      });

      if (res.data.statusCode == 200 || res.data.statusCode == 201) {
        dispatch(
          updateAddress({
            ...formVals,
            state: selectedState,
            addressType: selectedAddressType,
            isEdit: true,
          }),
        );
        dispatch(
          updateErrorDetails({
            title: "Success",
            displayError: "Address details saved successfully.",
            success: true,
          }),
        );
        dispatch(setCurrentStep(3));
        setActiveStep(3);
      } else {
        dispatch(
          updateErrorDetails({
            title: "Error",
            displayError: "Failed to save address details.",
            success: false,
          }),
        );
      }
    } catch (error) {
      dispatch(
        updateErrorDetails({
          title: "Error",
          displayError: error,
          success: false,
        }),
      );
    } finally {
      dispatch(updateLoadingDetails({ isLoading: false }));
    }
  };

  const handleUpdateContinue = async (e: React.FormEvent) => {
    e.preventDefault();


    try {
      dispatch(updateLoadingDetails({ isLoading: true }));

      updateErrorDetails({ title: null, displayError: null, success: null });

      const res = await onBoardingService.updateAddress({
        businessId: businessDetails.businessId,
        addressType: selectedAddressType,
        addressLine1: formVals.addressLine1,
        addressLine2: formVals.addressLine2,
        city: formVals.city,
        state: selectedState.toLocaleUpperCase(),
        country: formVals.country.toLocaleUpperCase(),
        pincode: formVals.pincode,
      });

      if (res.statusCode == 200 || res.statusCode == 201) {
        dispatch(
          updateAddress({
            ...formVals,
            state: selectedState,
            addressType: selectedAddressType,
            isEdit: true,
          }),
        );
        dispatch(
          updateErrorDetails({
            title: "Success",
            displayError: "Address details saved successfully.",
            success: true,
          }),
        );
        dispatch(setCurrentStep(3));
        setActiveStep(3);
      } else {
        dispatch(
          updateErrorDetails({
            title: "Error",
            displayError: "Failed to save address details.",
            success: false,
          }),
        );
      }
    } catch (error) {
      dispatch(
        updateErrorDetails({
          title: "Error",
          displayError: error,
          success: false,
        }),
      );
    } finally {
      dispatch(updateLoadingDetails({ isLoading: false }));
    }
  };

  const handleDrawerChange = (value: string) => {
    if (value == "selectedAddressType") {
      setError((preValu) =>
        preValu.filter((valu) => valu != "selectedAddressType"),
      );
    } else {
      setError((preValu) => preValu.filter((valu) => valu != "selectedState"));
    }
  };

  // State and city api

  useEffect(() => {
    setFormVals({
      ...formVals,
      city: "",
      pincode: "",
    });
    removError("pincode");
    if (selectedState != "") {
      getBuyerDetails();
    }
  }, [selectedState]);

  const getBuyerDetails = async () => {
    setFormVals({
      ...formVals,
      pincode: "",
      city: "",
    });
    setCity("");
    dispatch(updateLoadingDetails({ isLoading: true }));

    try {
      const response: any = await stateCityService.getCityByState(
        "India",
        selectedState,
      );

      const cities = response.data.map((city) => {
        return { value: city, label: city };
      });

      const cityIndex = cities.findIndex((c) => c.value == address.city);

      setFetchCities(cities);

      console.log(address.city, address.pincode);

      if (cityIndex !== -1) {
        setCity(address.city);
        validatePincode({target:{value:address.pincode}})
        setFormVals({
          ...formVals,
          pincode: address.pincode,
        });
      }
    } catch (error) {
      console.error("Error fetching buyer details:", error);
    } finally {
      dispatch(updateLoadingDetails({ isLoading: false }));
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
      //     dispatch(updateLoadingDetails({ isLoading: true }));
      //     const isValid: boolean = await stateCityService.validatePincode(
      //       val,
      //       formVals.city,
      //     );
      //     console.log(isValid);
      //     console.log(error);
      //     if (isValid) {
      //       setIsValidPincode(true);
      //       removError("pincode");
      //       dispatch(updateLoadingDetails({ isLoading: false }));
      //     } else {
      //       setIsValidPincode(false);
      //       // isError("pincode");
      //       setError((prev)=>[...prev,'pincode'])
      //       dispatch(updateLoadingDetails({ isLoading: false }));
      //     }
      //     console.log(error)
      //   } catch (err) {
      //     setIsValidPincode(false);
      //     dispatch(updateLoadingDetails({ isLoading: false }));
      //   }
      // } else {
      //   setIsValidPincode(false);
      // }
    }
  };

  return (
    <form
      className="flex flex-col gap-5 bg-[#fff] p-8 flex-1 mx-4 rounded-[10px]  mt-28 mb-[130px]"
      onSubmit={handleContinue}
    >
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
              className="bg-[#F3F3F3] w-full rounded-[12px] text-[#222] text-base border-none px-3 py-3 flex justify-between items-center"
              onClick={() => setAddressTypeDrawer(true)}
            >
              <span className={selectedAddressType ? "" : "text-[#8E9196]"}>
                {getAddressLabel(selectedAddressType) || "Select Address Type"}
              </span>
              <DownCaretIcon />
            </button>
          </DrawerTrigger>
          <DrawerContent className="max-h-[90vh] pb-4">
            <DrawerTitle></DrawerTitle>
            <h3 className="text-lg text-[#222] font-semibold px-2">
              Select Address Type
            </h3>
            <div className="flex flex-col divide-y max-h-[70vh]  overflow-y-auto">
              {addressTypes.map((option) => (
                <DrawerClose asChild key={option.value}>
                  <button
                    type="button"
                    className="w-full text-left px-5 py-3 text-base text-[#222] bg-transparent hover:bg-[#f3f3f3] flex items-center justify-between"
                    onClick={() => {
                      setSelectedAddressType(option.value);
                      setAddressTypeDrawer(false);
                      handleDrawerChange("selectedAddressType");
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
      </div>
      {/* Address Line 1 */}
      <div>
        <label className="block mb-1 text-[15px] font-semibold">
          Address Line 1<span className="text-[#ea384c] ml-1">*</span>
        </label>
        <ValidatedInput
          className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
          placeholder="Enter Address Line 1"
          value={formVals.addressLine1}
          name="addressLine1"
          onChange={handleInputChange}
          required
          errorMessages={{
            required: "Address is required",
          }}
          errorClassName="border-red-500"
          addError={isError}
          removErr={removError}
        />
      </div>
      {/* Address Line 2 */}
      <div>
        <label className="block mb-1 text-[15px] font-semibold">
          Address Line 2
        </label>
        <ValidatedInput
          className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
          placeholder="Enter Address Line 2"
          value={formVals.addressLine2}
          name="addressLine2"
          onChange={handleInputChange}
          addError={isError}
          removErr={removError}
        />
      </div>

      {/* Country */}
      <div>
        <label className="block mb-1 text-[15px] font-semibold ">Country</label>
        <ValidatedInput
          className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
          placeholder="Enter Country"
          value={formVals.country}
          name="country"
          onChange={handleInputChange}
          addError={isError}
          removErr={removError}
        />
      </div>

      {/* State */}
      <div>
        <label className="block mb-1 text-[15px] font-semibold ">
          State<span className="text-[#ea384c] ml-1">*</span>
        </label>
        <Drawer open={stateDrawer} onOpenChange={setStateDrawer}>
          <DrawerTrigger asChild>
            <button
              type="button"
              className="bg-[#F3F3F3] w-full rounded-[12px] text-[#222] text-base border-none px-3 py-3 flex justify-between items-center"
              onClick={() => setStateDrawer(true)}
            >
              <span className={selectedState ? "" : "text-[#8E9196]"}>
                {getStateLabel(selectedState) || "Select State"}
              </span>
              <DownCaretIcon />
            </button>
          </DrawerTrigger>
          <DrawerContent className="max-h-[90vh] pb-4">
            <DrawerTitle></DrawerTitle>
            <h3 className="text-lg text-[#222] font-semibold px-2">
              Select State
            </h3>
            <div className="flex flex-col divide-y max-h-[70vh]  overflow-y-auto">
              {stateOptions.map((option) => (
                <DrawerClose asChild key={option.value}>
                  <button
                    type="button"
                    className="w-full text-left px-5 py-3 text-base text-[#222] bg-transparent hover:bg-[#f3f3f3] flex items-center justify-between"
                    onClick={() => {
                      setSelectedState(option.value);
                      setStateDrawer(false);
                      handleDrawerChange("selectedState");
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
              className="bg-[#F3F3F3] w-full rounded-[9px] text-[#222] text-base border-none px-3 py-3 flex justify-between items-center"
              onClick={() => setCityDrawer(true)}
            >
              <span className={city ? "" : "text-[#8E9196]"}>
                {city || "Select City"}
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
                        setFormVals((prev) => ({
                          ...prev,
                          city: city.value,
                          pincode: "",
                        }));
                        setCity(city.value);
                        removError("city");
                        removError("pincode");
                        setCityDrawer(false);
                        setCitySearch("");
                      }}
                    >
                      <span>{city.label}</span>

                      {formVals.city === city.label && (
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
      </div>

      {/* Pincode */}
      <div>
        <label className="block mb-1 text-[15px] font-semibold ">
          Pincode<span className="text-[#ea384c] ml-1">*</span>
        </label>
        <ValidatedInput
          className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
          placeholder="Enter Pincode"
          value={formVals.pincode}
          name="pincode"
          onChange={validatePincode}
          required
          inputMode="numeric"
          pattern={PIN_REGEX}
          minLength={6}
          maxLength={6}
          errorMessages={{
            required: "Pincode is required",
            pattern: "Please enter a valid pincode",
          }}
          errorClassName="border-red-500"
          addError={isError}
          removErr={removError}
        />
        {/* ✅ Success Message */}
        {formVals.pincode.length === 6 && isValidPincode && (
          <p className="flex items-center justify-start text-green-600">
            <img className="h-4 w-4 mr-1" src={CIRCLE_CHECK} alt="status" />
            PIN Code is valid.
          </p>
        )}
        {/* ✅ Invalid Message */}
        {formVals.pincode.length === 6 && !isValidPincode && (
          <p className="flex items-center justify-start text-sm text-red-500">
            PIN Code does not match {formVals.city}.
          </p>
        )}
      </div>
      {/* Actions */}
      {/* <div className="flex gap-4 mt-2 mb-3"> */}
      <div className="flex z-4 fixed bottom-[45px] gap-4 px-5 py-2 self-center bg-[#79D0B7] justify-center w-full">
        <Button
          type="button"
          variant="outline"
          size="lg"
          className="flex-1 text-[#0E7077] border-[#0E7077] bg-transparent"
          onClick={handleClear}
        >
          Clear
        </Button>

        {!address.isEdit ? (
          <Button
            type="submit"
            size="lg"
            className="flex-1 bg-[#0E7077] hover:bg-[#0E7077] text-white font-semibold"
            disabled={error.length > 0 && notShowSubm}
          >
            Save & Proceed
          </Button>
        ) : (
          <Button
            onClick={handleUpdateContinue}
            size="lg"
            className="flex-1 bg-[#0E7077] hover:bg-[#0E7077] text-white font-semibold"
            disabled={error.length > 0 && notShowSubm}
          >
            Update & Proceed
          </Button>
        )}
      </div>
      <BBPSNPSTFooter />
    </form>
  );
};

export default OnboardingAddress;
