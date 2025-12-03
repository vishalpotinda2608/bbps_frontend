import { getTypeLabel } from "@/utils/utils";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerTrigger,
} from "../ui/drawer";
import { Input } from "../ui/input";
import { useState, useEffect } from "react";
import {
  BUSINESS_TYPE_OPTIONS,
  LINE_OF_BUSINESS_OPTIONS,
} from "@/constants/onboarding";
import DownCaretIcon from "../ui/down-caret";
import B2bIdSection from "./B2bIdSection";
import { Button } from "../ui/button";
import { ValidatedInput } from "../ui/validated-input";
import { ALPHABET_REGEX, EMAIL_REGEX, MOBILE_REGEX } from "@/constants/regex";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  updateBusinessDetails,
  setPanVerified,
  setCurrentStep,
} from "@/store/slices/onboardingSlice";
import onBoardingService from "@/services/api/onBoardingService";
import React from "react";
import ErrorModal from "@/error/Error";
import ValidationErrorModal from "@/error/ValidationError";
import { updateErrorDetails } from "@/store/slices/errorSlice";
import { updateLoadingDetails } from "@/store/slices/LoadingSlice";
import BBPSNPSTFooter from "@/utils/BBPSNPSTFooter";

const requiredVals = ["legalBusinessName", "businessType", "primaryEmail"];

const BusinessDetails = ({
  activeStep,
  setActiveStep,
}: {
  activeStep: number;
  setActiveStep: (step: number) => void;
}) => {
  const dispatch = useAppDispatch();
  const { businessDetails, isPanVerified: reduxPanVerified } = useAppSelector(
    (state) => state.onboarding
  );

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [lobDrawerOpen, setLobDrawerOpen] = useState(false);
  const [formValues, setFormValues] = useState({
    legalBusinessName: businessDetails.legalBusinessName,
    brandName: businessDetails.brandName,
    contactNumber: businessDetails.contactNumber,
    primaryEmail: businessDetails.primaryEmail,
  });
  const [businessType, setBusinessType] = useState(
    businessDetails.businessType || ""
  );
  const [lineOfBusiness, setLineOfBusiness] = useState(
    businessDetails.lineOfBusiness || ""
  );
  const [b2bId, setB2bId] = useState(businessDetails.b2bId);
  const [isPanVerified, setIsPanVerified] = useState(reduxPanVerified);
  const [error, setError] = React.useState([]);
  const [permDefault, setPremDefault] = React.useState(false);
  const [isVerified, setIsVerified] = React.useState(false);
  const [isCustomise, setIsCustomise] = React.useState(false);
  const [displayError, setDisplayError] = React.useState(null);
  const [isEdit, setIsEdit] = useState(false);
  const [customB2bIdError, setCustomB2bIdError] = useState([]);
  const { errorDetails } = useAppSelector((state) => state.error);

  console.log(permDefault);
  console.log(error);
  console.log(businessDetails.legalBusinessName);

  useEffect(() => {
    navigator.geolocation.getCurrentPosition((location) => {
      window.localStorage.setItem("location", JSON.stringify(location.coords));
      // setPremDefault(true)
    });
  }, []);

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

  useEffect(() => {
    if (
      formValues.legalBusinessName == "" ||
      businessType == "" ||
      formValues.primaryEmail == ""
    ) {
      setError(() =>
        requiredVals.filter(
          (valu) =>
            formValues[valu] == "" ||
            (valu == "businessType" && businessType == "")
        )
      );
    }
  }, []);

  const handleSaveContinue = async (event: React.FormEvent) => {
    event.preventDefault();
    if (
      !window.localStorage.getItem("location") ||
      window.localStorage.getItem("location") == ""
      // && notShowSubm
    ) {
      event.preventDefault();
      setPremDefault(true);
      return;
    }

    try {
      dispatch(updateLoadingDetails({ isLoading: true }));
      dispatch(
        updateBusinessDetails({
          ...formValues,
          businessType: businessType,
          lineOfBusiness: lineOfBusiness,
        })
      );
      // setDisplayError(null);
      dispatch(
        updateErrorDetails({ title: null, displayError: null, success: null })
      );
      if (isEdit) {
        // const response = await onBoardingService.editBusinessDetails({
        //   legalBusinessName: formValues.legalBusinessName,
        //   brandName: formValues.brandName,
        //   contactNumber: formValues.contactNumber,
        //   businessType: businessType,
        //   lineOfBusiness: lineOfBusiness,
        //   b2bId: b2bId,
        //   geoCode: window.localStorage.getItem("location"),
        // });
      } else {
        console.log(businessDetails)
        console.log(b2bId)
        const response = await onBoardingService.addBusinessDetails({
          legalBusinessName: formValues.legalBusinessName,
          brandName: formValues.brandName,
          contactNumber: formValues.contactNumber,
          businessType: businessType,
          lineOfBusiness: lineOfBusiness,
          b2BIds: [ 
            {
              b2bId: b2bId,
              b2bIdType: "PUBLIC",
              defaultB2bId: true,
            },
          ],
          // geoCode: window.localStorage.getItem("location"),
        });
      }

      // if(response){
      //   throw(response)
      // }
      // setDisplayError(null);
    } catch (error) {
      console.log(
        "---------------------%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%",
        error
      );
      // setDisplayError(error);
      dispatch(
        updateErrorDetails({
          title: "Error",
          displayError: error,
          success: false,
        })
      );
      return;
    } finally {
      dispatch(updateLoadingDetails({ isLoading: false }));
    }

    dispatch(setCurrentStep(1));

    console.log({ ...formValues, businessType, lineOfBusiness, b2bId });
    setActiveStep(1);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // setNotShowSubm(true);
    setFormValues((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleClear = () => {
    setError(requiredVals);
    // setNotShowSubm(true);
    setFormValues({
      legalBusinessName: "",
      brandName: "",
      contactNumber: "",
      primaryEmail: "",
    });
    setBusinessType("");
    setLineOfBusiness("");
  };

  const handleB2bIdChange = (newValue: string) => {
    // console.log('---------------------------------,b2bId')
    setB2bId(newValue);
    setError((preValu) => preValu.filter((valu) => valu != "b2bId"));
  };

  const enquireBusinessApi = (requestId: string) => {
    onBoardingService.enquireBusiness(requestId).then((response) => {
      !response.data.isNew &&
        setFormValues({
          legalBusinessName: response.data.NameOfBusiness || "",
          brandName: response.data.brandName,
          contactNumber: "",
          primaryEmail: "",
        });
    });
  };

  const handleDrawerChange = () => {
    setError((preValu) => preValu.filter((valu) => valu != "businessType"));
  };

  const verifyHandler = (idIsVerified: boolean) => {
    setIsVerified(idIsVerified);
  };

  return (
    <form
      className="flex flex-col gap-5 mb-[130px] bg-[#fff] p-8 flex-1 mx-4 rounded-[10px]  mt-28"
      onSubmit={handleSaveContinue}
    >
        <div>
          <label className="block mb-1 text-[15px] font-semibold text">
            Legal Business Name<span className="text-[#ea384c] ml-1">*</span>
          </label>
          <ValidatedInput
            className="bg-[#F3F3F3] text-[#222]  placeholder:text"
            placeholder="Enter Legal Business Name"
            name="legalBusinessName"
            value={formValues.legalBusinessName}
            onChange={handleInputChange}
            required
            pattern={ALPHABET_REGEX}
            errorMessages={{
              required: "Legal business name is required",
              pattern: "Only alphabets and spaces are allowed",
            }}
            errorClassName="border-red-500"
            addError={isError}
            removErr={removError}
          />
        </div>
        <div>
          <label className="block mb-1 text-[15px] font-semibold text">
            Brand Name
          </label>
          <ValidatedInput
            className="bg-[#F3F3F3] text-[#222] text-base  placeholder:text"
            placeholder="Enter Brand Name"
            value={formValues.brandName}
            name="brandName"
            pattern={ALPHABET_REGEX}
            onChange={handleInputChange}
            errorMessages={{
              required: "Please enter Brand",
              pattern: "Only alphabets and spaces are allowed",
            }}
            errorClassName="border-red-500"
            addError={isError}
            removErr={removError}
          />
        </div>
        <div>
          <label className="block mb-1 text-[15px] font-semibold text">
            Contact Number
          </label>
          <ValidatedInput
            className="bg-[#F3F3F3] text-[#222] text-base placeholder:text"
            placeholder="Enter Contact Number"
            value={formValues.contactNumber}
            pattern={MOBILE_REGEX}
            name="contactNumber"
            onChange={handleInputChange}
            maxLength={10}
            errorMessages={{
              required: "Please Contact Number",
              pattern: "Enter Valid Contact Number",
            }}
            errorClassName="border-red-500"
            inputMode="tel"
            addError={isError}
            removErr={removError}
          />
        </div>
        <div>
          <label className="block mb-1 text-[15px] font-semibold">
            Primary Email ID<span className="text-[#ea384c] ml-1">*</span>
          </label>
          <ValidatedInput
            className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
            placeholder="Enter Primary Email ID"
            value={formValues.primaryEmail}
            name="primaryEmail"
            onChange={handleInputChange}
            required
            pattern={EMAIL_REGEX}
            errorMessages={{
              pattern: "Please enter a valid email",
            }}
            errorClassName="border-red-500"
            addError={isError}
            removErr={removError}
          />
        </div>
        <div>
          <label className="block mb-1 text-[15px] font-semibold text">
            Business Type<span className="text-[#ea384c] ml-1">*</span>
          </label>
          <Drawer open={drawerOpen} onOpenChange={setDrawerOpen}>
            <DrawerTrigger asChild>
              <button
                type="button"
                className="bg-[#F3F3F3] w-full rounded-[12px] text-[#222] text-base border-none px-3 py-3 flex justify-between items-center"
                onClick={() => setDrawerOpen(true)}
              >
                <span className={businessType ? "" : "text"}>
                  {getTypeLabel(businessType, BUSINESS_TYPE_OPTIONS) ||
                    "Select Type of Business"}
                </span>
                <DownCaretIcon />
              </button>
            </DrawerTrigger>
            <DrawerContent className="max-h-[90vh] pb-4">
              <h3 className="text-lg text-[#222] font-semibold px-2">
                Business Type
              </h3>
              <div className="flex flex-col divide-y max-h-[70vh] overflow-y-auto">
                {BUSINESS_TYPE_OPTIONS.map((option) => (
                  <DrawerClose asChild key={option.value}>
                    <button
                      type="button"
                      className="w-full text-left px-5 py-3 text-base text-[#222] bg-transparent hover:bg-[#f3f3f3] flex items-center justify-between"
                      onClick={() => {
                        setBusinessType(option.value);
                        setDrawerOpen(false);
                        handleDrawerChange();
                      }}
                    >
                      <span>{option.label}</span>
                      {businessType === option.value && (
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
        <div>
          <label className="block mb-1 text-[15px] font-semibold text">
            Line of Business
          </label>
          <Drawer open={lobDrawerOpen} onOpenChange={setLobDrawerOpen}>
            <DrawerTrigger asChild>
              <button
                type="button"
                className="bg-[#F3F3F3] w-full rounded-[12px] text-[#222] text-base border-none px-3 py-3 flex justify-between items-center"
                onClick={() => setLobDrawerOpen(true)}
              >
                <span className={lineOfBusiness ? "" : "text"}>
                  {getTypeLabel(lineOfBusiness, LINE_OF_BUSINESS_OPTIONS) ||
                    "Select Line of Business"}
                </span>
                <DownCaretIcon />
              </button>
            </DrawerTrigger>
            <DrawerContent className="max-h-[90vh] pb-4">
              <h3 className="text-lg text-[#222] font-semibold px-2">
                Line of Business
              </h3>
              <div className="flex flex-col divide-y max-h-[70vh]  overflow-y-auto">
                {LINE_OF_BUSINESS_OPTIONS.map((option) => (
                  <DrawerClose asChild key={option.value}>
                    <button
                      type="button"
                      className="w-full text-left px-5 py-3 text-base text-[#222] bg-transparent hover:bg-[#f3f3f3] flex items-center justify-between"
                      onClick={() => {
                        setLineOfBusiness(option.value);
                        setLobDrawerOpen(false);
                      }}
                    >
                      <span>{option.label}</span>
                      {lineOfBusiness === option.value && (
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
            disabled={
              // error.length > 0 || permDefault || (isCustomise && !isVerified)
              error.length > 0 || permDefault
              // && notShowSubm
            }
            // onClick={onSubmit}
          >
            Save & Proceed
          </Button>
        </div>
        <BBPSNPSTFooter />
        
        {permDefault && (
          <div className="text-center">
            <p className="block ">Location Is Required To Prooced Further</p>
          </div>
        )}
    
    
    </form>
  );
};

export default BusinessDetails;
