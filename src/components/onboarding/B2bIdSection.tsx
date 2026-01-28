import React, { useEffect, useState } from "react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { ValidatedInput } from "../ui/validated-input";
import { B2BID_REGEX } from "@/constants/regex";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import CustomDropDown from "../ui/customDropDown";
import CustomToolTip from "../ui/customToolTip";
import onBoardingService from "@/services/api/onBoardingService";
import { updateLoadingDetails } from "@/store/slices/LoadingSlice";
import commonService from "@/services/api/commonService";
const dummy_li = ["-"];
const dropDownInitialState = {
  dropDown1: false,
  dropDown2: false,
  dropDown3: false,
};

const B2bIdSection = ({
  value,
  onChange,
  onVerify,
  onCustomise,
  errorInfo,
  onVerifyComplete,
  isCustomise,
}: {
  value: string;
  onChange: (value: string) => void;
  onVerify: (idIsVerified: boolean) => void;
  onCustomise: any;
  errorInfo: (errorMessage: {
    title: string;
    errorMessage: string;
    success: boolean;
  }) => void;
  onVerifyComplete: (value: boolean) => void;
  isCustomise: boolean;
}) => {
  const { businessDetails } = useAppSelector((state) => state.onboarding);
  const [fetchedB2bId, setFetchedB2bId] = useState([]);
  const [customB2bId, setCustomB2bId] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const [error, setError] = React.useState([]);
  const [permaDisable, setPremaDisable] = React.useState(false);
  const [dropDownDisplay, setDropDownDisplay] = useState(dropDownInitialState);
  const [dropDownValue, setDropDownValue] = useState({
    text1: "",
    dropDown1: "-",
    dropDown2: "-",
    text2: "",
    text3: "",
  });
  const dispatch = useAppDispatch();

  useEffect(() => {
    const getB2bId = async () => {
      let b2bIds = [];
      const res: any = await onBoardingService.generateB2bId();
      if (res.data.statusCode == 200 || res.data.statusCode == 201) {
        b2bIds = [...res.data.data, "customise"];
        setFetchedB2bId(b2bIds);
        // res.data.data.push("customise");
      }
    };
    getB2bId();
  }, []);

  const handleCustomB2bIdChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    key: string
  ) => {
    setIsVerified(false);
    setDropDownValue((preValu) => ({ ...preValu, [key]: e.target.value }));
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

  const verifyCustomB2bId = async (event) => {
    if (
      !window.localStorage.getItem("location") ||
      window.localStorage.getItem("location") == ""
    ) {
      setPremaDisable(true);
      event.preventDefault();
      return;
    }

    if (
      dropDownValue.text1 == "" ||
      dropDownValue.dropDown1 == "" ||
      dropDownValue.dropDown2 == "" ||
      dropDownValue.text2 == ""
    ) {
      errorInfo({
        title: "Error!",
        errorMessage: "Please enter a valid B2B ID to verify.",
        success: false,
      });
      return;
    }

    // ---------- Prepare Custom B2B ID ----------
    const finalCustB2BId =
      dropDownValue.text1 +
      dropDownValue.dropDown1 +
      dropDownValue.text2 +
      dropDownValue.dropDown2 +
      dropDownValue.text3;

    console.log(finalCustB2BId);

    setIsVerifying(true);
    dispatch(updateLoadingDetails({ isLoading: true }));

    // ---------- STEP 1: Send Verify Request ----------
    const verifyResp: any = await onBoardingService.verifyCustomId({
      b2bId: finalCustB2BId,
    });

    console.log(verifyResp);
    // If API did not return requestId → stop
    if (!verifyResp?.requestId) {
      dispatch(updateLoadingDetails({ isLoading: false }));
      errorInfo({
        title: "Error!",
        errorMessage: verifyResp?.message || "Verification failed.",
        success: false,
      });
      return;
    }

    // ---------- STEP 2: POLLING FUNCTION ----------
    const pollCustomB2bStatus = (requestId) => {
      let attempts = 0;
      const maxAttempts = 10;

      return new Promise((resolve, reject) => {
        const interval = setInterval(async () => {
          attempts++;

          const statusRes = await commonService.checkEnquiryStatus(requestId);

          console.log("Checking B2B status...", attempts, statusRes);

          // SUCCESS
          if (statusRes?.message === "SUCCESS") {
            clearInterval(interval);
            resolve(statusRes);
          }

          // MAX ATTEMPTS REACHED = FAIL
          if (attempts >= maxAttempts) {
            clearInterval(interval);
            reject("Verification still in progress. Please try again.");
          }
        }, 1000);
      });
    };

    // ---------- STEP 3: Start Polling ----------
    try {
      const status = await pollCustomB2bStatus(verifyResp.requestId);

      // SUCCESS FLOW
      onVerify(true);
      onVerifyComplete(true);
      setIsVerified(true);

      const isUnique = !finalCustB2BId.includes("USED");

      if (isUnique) {
        errorInfo({
          title: "Success!",
          errorMessage: "B2B ID is available.",
          success: true,
        });
        onChange(finalCustB2BId);
      } else {
        errorInfo({
          title: "Error!",
          errorMessage:
            "The B2B ID already exists. Please retry a new combination.",
          success: false,
        });
      }
    } catch (err) {
      // FAILED / TIMEOUT
      console.log("Error:", err);

      onVerify(false);
      setIsVerified(false);

      errorInfo({
        title: "Error!",
        errorMessage: err,
        success: false,
      });
    }

    // ---------- STEP 4: Remove Loader ----------
    setIsVerifying(false);
    dispatch(updateLoadingDetails({ isLoading: false }));
  };

  const handleRadioChange = (newValue: string) => {
    if (newValue === "customise") {
      onChange("customise");
      setCustomB2bId(true);
      onCustomise(true);
    } else {
      onChange(newValue);
      onCustomise(false);
      setCustomB2bId(false);
    }
  };

  const handleDropDown = (label: string) => {
    setDropDownDisplay((preValu) => ({ ...preValu, [label]: !preValu[label] }));
  };

  const handleClcik = (valu: string, key: string) => {
    setDropDownDisplay(dropDownInitialState);
    setDropDownValue((preValu) => ({ ...preValu, [key]: valu }));
  };

  return (
    <div id="newPare">
      <label className="block mb-2 text-[15px] font-semibold text-[var(--color-text)]">
        Select B2B ID<span className="text-[var(--color-error)] ml-1">*</span>
      </label>
      <RadioGroup
        value={(customB2bId && "customise") || value}
        onValueChange={handleRadioChange}
        className="flex flex-wrap gap-x-5 gap-y-2 items-center"
      >
        {fetchedB2bId.map((option) => (
          <div key={option} className="flex items-center space-x-1">
            <RadioGroupItem
              id={`b2b-${option}`}
              value={option}
              className="mr-1"
            />
            <label
              htmlFor={`b2b-${option}`}
              className="text-base text-[var(--color-text)] font-medium cursor-pointer"
            >
              {option}
            </label>
          </div>
        ))}
      </RadioGroup>

      {(value === "customise" || isCustomise) && (
        <div>
          <div className="flex items-center mb-2 mt-2">
            <span className="font-bold mr-2"> B2BID</span>
            <div className="mt-1">
              <CustomToolTip />
            </div>
          </div>
          <div className="">
            <div className="w-full mb-2">
              <p className="text-left mt-2">Prefix</p>
              <ValidatedInput
                className="bg-[var(--color-neutral-100)] text-[var(--color-text)] text-base border-none placeholder:text-[var(--color-neutral-500)]  h-[48px] rounded-[9px] inline-block"
                placeholder="Enter Business Name"
                value={dropDownValue.text1}
                onChange={(event) => handleCustomB2bIdChange(event, "text1")}
                pattern={B2BID_REGEX}
                errorMessages={{}}
                errorClassName="border-[var(--color-error)]"
                addError={isError}
                removErr={removError}
              />
              
            </div>
            {/* <CustomDropDown
              dropDownDisplay={dropDownDisplay.dropDown1}
              handleDropDown={handleDropDown}
              dropDownValue={dropDownValue.dropDown1}
              dummy_li={dummy_li}
              handleClcik={handleClcik}
              dropDownName="dropDown1"
            /> */}

            <div className="w-full mb-2">
              <p className="text-left mt-2">Main Identifier</p>
              <ValidatedInput
                className="bg-[var(--color-neutral-100)] text-[var(--color-text)] text-base border-none placeholder:text-[var(--color-neutral-500)] w-full h-[48px] rounded-[9px] inline-block"
                placeholder="Enter Unique Registered Number"
                value={dropDownValue.text2}
                onChange={(event) => handleCustomB2bIdChange(event, "text2")}
                pattern={B2BID_REGEX}
                errorMessages={{}}
                errorClassName="border-[var(--color-error)]"
                addError={isError}
                removErr={removError}
              />
              
            </div>

            {/* <CustomDropDown
              dropDownDisplay={dropDownDisplay.dropDown2}
              handleDropDown={handleDropDown}
              dropDownValue={dropDownValue.dropDown2}
              dummy_li={dummy_li}
              handleClcik={handleClcik}
              dropDownName="dropDown2"
            /> */}
            <div className="w-full mb-2">
              <p className="text-left mt-2">Suffix</p>
              <ValidatedInput
                className="bg-[var(--color-neutral-100)] text-[var(--color-text)] text-base border-none placeholder:text-[var(--color-neutral-500)] w-full h-[48px] rounded-[9px] inline-block"
                placeholder="Enter Category or Department"
                value={dropDownValue.text3}
                onChange={(event) => handleCustomB2bIdChange(event, "text3")}
                pattern={B2BID_REGEX}
                errorMessages={{}}
                errorClassName="border-[var(--color-error)]"
                addError={isError}
                removErr={removError}
              />
              
            </div>
          </div>
          <div className="ml-auto w-[160px]">
            <button
              type="button"
              onClick={verifyCustomB2bId}
              disabled={isVerifying || permaDisable}
              className="bg-transparent border-none p-0 m-0 text-[#175A60]  hover:text-[#175A60] min-w-[200px] mt-[20px] mb-4"
            >
              {(isVerified && "Available") ||
                (isVerifying ? "Verifying..." : "Check Availability")}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default B2bIdSection;
