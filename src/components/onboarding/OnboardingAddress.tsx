import React, { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Drawer,
  DrawerTrigger,
  DrawerContent,
  DrawerClose,
} from "@/components/ui/drawer";
import DownCaretIcon from "@/components/ui/down-caret";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { updateAddress, setCurrentStep } from "@/store/slices/onboardingSlice";
import { ValidatedInput } from "../ui/validated-input";
import { PIN_REGEX } from "@/constants/regex";
import onBoardingService from "@/services/api/onBoardingService";
import ErrorModal from "@/error/Error";
import { updateErrorDetails } from "@/store/slices/errorSlice";
import { updateLoadingDetails } from "@/store/slices/LoadingSlice";
import BBPSNPSTFooter from "@/utils/BBPSNPSTFooter";

const addressTypes = [
  { value: "REGISTERED ADDRESS", label: "REGISTERED ADDRESS" },
  { value: "CORPORATE OFFICE", label: "CORPORATE OFFICE" },
  { value: "BRANCH OFFICE", label: "BRANCH OFFICE" },
  { value: "HEAD OFFICE", label: "HEAD OFFICE" },
  { value: "OTHER", label: "OTHER" },
];

const requiredVals = ["addressLine1", "city", "pincode", "selectedAddressType", "selectedState"];

const stateOptions = [
  {
    label: "Andaman And Nicobar Islands",
    value: "Andaman And Nicobar Islands",
  },
  { label: "Andhra Pradesh", value: "Andhra Pradesh" },
  { label: "Arunachal Pradesh", value: "Arunachal Pradesh" },
  { label: "Assam", value: "Assam" },
  { label: "Bihar", value: "Bihar" },
  { label: "Chandigarh", value: "Chandigarh" },
  { label: "Chhattisgarh", value: "Chhattisgarh" },
  { label: "Dadra And Nagar Haveli", value: "Dadra And Nagar Haveli" },
  { label: "Daman And Diu", value: "Daman And Diu" },
  { label: "Delhi", value: "Delhi" },
  { label: "Goa", value: "Goa" },
  { label: "Gujarat", value: "Gujarat" },
  { label: "Haryana", value: "Haryana" },
  { label: "Himachal Pradesh", value: "Himachal Pradesh" },
  { label: "Jammu & Kashmir", value: "Jammu & Kashmir" },
  { label: "Jharkhand", value: "Jharkhand" },
  { label: "Karnataka", value: "Karnataka" },
  { label: "Kerala", value: "Kerala" },
  { label: "Ladakh", value: "Ladakh" },
  { label: "Lakshadweep", value: "Lakshadweep" },
  { label: "Madhya Pradesh", value: "Madhya Pradesh" },
  { label: "Maharashtra", value: "Maharashtra" },
  { label: "Manipur", value: "Manipur" },
  { label: "Meghalaya", value: "Meghalaya" },
  { label: "Mizoram", value: "Mizoram" },
  { label: "Nagaland", value: "Nagaland" },
  { label: "Odisha", value: "Odisha" },
  { label: "Puducherry", value: "Puducherry" },
  { label: "Punjab", value: "Punjab" },
  { label: "Rajasthan", value: "Rajasthan" },
  { label: "Sikkim", value: "Sikkim" },
  { label: "Tamil Nadu", value: "Tamil Nadu" },
  { label: "Telangana", value: "Telangana" },
  { label: "Tripura", value: "Tripura" },
  { label: "Uttar Pradesh", value: "Uttar Pradesh" },
  { label: "Uttarakhand", value: "Uttarakhand" },
  { label: "West Bengal", value: "West Bengal" },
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
  const { address } = useAppSelector((state) => state.onboarding);
  const {businessDetails} = useAppSelector((state) => state.onboarding)

  const [stateDrawer, setStateDrawer] = React.useState(false);
  const [selectedState, setSelectedState] = React.useState(address.state || "");
  const [addressTypeDrawer, setAddressTypeDrawer] = React.useState(false);
  const [selectedAddressType, setSelectedAddressType] = React.useState(
    address.addressType || ""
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
  const [displayError, setDisplayError] = React.useState(null);
  const { errorDetails } = useAppSelector((state) => state.error);
  

  useEffect(() => {
    if (
      formVals.addressLine1 == "" ||
      formVals.city == "" ||
      formVals.pincode == "" ||
      selectedAddressType == "" ||
      selectedState == ""
    ) {
      setError(() => requiredVals.filter((valu) => formVals[valu] == "" ||
      (valu == "selectedAddressType" && selectedAddressType == "") ||
      (valu == "selectedState" && selectedState == "") ));
    }
  }, []);

  // if (errorDetails.displayError) {
  //     setTimeout(() => {
  //       dispatch(
  //         updateErrorDetails({ title: null, displayError: null, success: null })
  //       );
  //     }, 5000);
  //   }

  // Sync local state with Redux when component mounts
  // useEffect(() => {
  //   setFormVals({
  //     addressType: address.addressType || "",
  //     addressLine1: address.addressLine1 || "",
  //     addressLine2: address.addressLine2 || "",
  //     city: address.city || "",
  //     state: address.state || "",
  //     country: address.country || "India",
  //     pincode: address.pincode || "",
  //   });
  //   setSelectedState(address.state || "");
  //   setSelectedAddressType(address.addressType || "");
  // }, [address]);

  // useEffect(() => {
  //   async function getDetails() {
  //     const deatils = await onBoardingService.getBusinessAddress();
  //     if(deatils.addressLine1 !== ''){
  //       console.log('---------------------------running')
  //       setNotShowSubm(false)
  //     }
  //     // setData(data)
  //     if (deatils) {
  //       setFormVals({
  //         addressType: deatils.addressType || "",
  //         addressLine1: deatils.addressLine1 || "",
  //         addressLine2: deatils.addressLine2 || "",
  //         city: deatils.city || "",
  //         state: deatils.state || "",
  //         country: deatils.country || "India",
  //         pincode: deatils.pincode || "",
  //       });
  //     }
  //   }
  //   getDetails();
  // }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setNotShowSubm(true);
    setFormVals((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleClear = () => {
    setError(requiredVals)
    setNotShowSubm(true)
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
    try {
      // dispatch(
      //   updateAddress({
      //     ...formVals
      //   })
      // );
      dispatch(updateLoadingDetails({isLoading: true}))
      dispatch(
        updateAddress({
          ...formVals,
          state: selectedState,
          addressType: selectedAddressType,
        })
      );
      // setDisplayError(null);
      updateErrorDetails({ title: null, displayError: null, success: null })

      const res = await onBoardingService.addAddressDetails({
        // addressType: formVals.addressType,
        businessId: businessDetails.businessId,
        addressType: selectedAddressType,
        addressLine1: formVals.addressLine1,
        addressLine2: formVals.addressLine2,
        city: formVals.city,
        // state: formVals.state,
        state: selectedState,
        country: formVals.country,
        pincode: formVals.pincode,
      });

      // if(response){
      //   throw(response)
      // }
      // setDisplayError(null);
    } catch (error) {
      console.log("---------------------%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%",error);
      // setDisplayError(error);
      updateErrorDetails({ title: "Error", displayError: error, success: false })
      return;
    } finally {
      dispatch(updateLoadingDetails({isLoading: false}))
    }

    // Update Redux store
    // dispatch(
    //   updateBusinessDetails({
    //     ...formValues,
    //     businessType,
    //     lineOfBusiness,
    //     b2bId,
    //   })
    // );
    dispatch(setCurrentStep(3));
    setActiveStep(3);
    // Send Http Request
    console.log("-----------------------------------------", formVals);
    // Update Redux store with address information
  };

  const handleDrawerChange = (value: string) => {
    if (value == "selectedAddressType") {
      setError((preValu) =>
        preValu.filter((valu) => valu != "selectedAddressType")
      );
    } else {
      setError((preValu) =>
        preValu.filter((valu) => valu != "selectedState")
      );
    }
  };

  // const handleClearError = () => {
  //   setDisplayError(null)
  // } 

  return (
    <form
      className="flex flex-col gap-5 bg-[#fff] p-8 flex-1 mx-4 rounded-[10px]  mt-28 mb-[130px]"
      onSubmit={handleContinue}
    >
      {/* Address Type */}
      {/* <ErrorModal
        title="Error"
        errorMessage={displayError}
        open={displayError ? true : false}
        clearError={handleClearError}
      ></ErrorModal> */}
      <div>
        <div className="flex justify-between">
          <label className="block mb-1 text-[15px] font-semibold">
            Address Type<span className="text-[#ea384c] ml-1">*</span>
          </label>
          {/* <button
            onClick={() => {
              dispatch(setCurrentStep(3));
              setActiveStep(3);
            }}
            className="text-[#09A0DC] underline font-medium hover:opacity-80"
          >
            Skip
          </button> */}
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
      {/* City */}
      <div>
        <label className="block mb-1 text-[15px] font-semibold ">
          City<span className="text-[#ea384c] ml-1">*</span>
        </label>
        <ValidatedInput
          className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
          placeholder="Enter City"
          value={formVals.city}
          name="city"
          onChange={handleInputChange}
          required
          errorMessages={{
            required: "City is required",
          }}
          errorClassName="border-red-500"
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
          onChange={handleInputChange}
          required
          inputMode="numeric"
          pattern={PIN_REGEX}
          errorMessages={{
            required: "Pincode is required",
            pattern: "Please enter a valid pincode",
          }}
          errorClassName="border-red-500"
          addError={isError}
          removErr={removError}
        />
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
        <Button
          type="submit"
          size="lg"
          className="flex-1 bg-[#0E7077] hover:bg-[#0E7077] text-white font-semibold"
          disabled={error.length > 0 && notShowSubm}
        >
          Save & Proceed
        </Button>
      </div>
      <BBPSNPSTFooter />
    </form>
  );
};

export default OnboardingAddress;
