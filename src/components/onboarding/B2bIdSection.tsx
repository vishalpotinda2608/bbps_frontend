import React, { useEffect, useState } from "react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";
import { ValidatedInput } from "../ui/validated-input";
import { B2BID_REGEX } from "@/constants/regex";
// import onBoardingService, { generateB2bId } from "@/services/api/onBoardingService";
import { useSelector } from "react-redux";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import arrowSvg from "../../assets/arrow-down-filled-triangle-svgrepo-com.svg";
import { optional } from "zod";
import CustomDropDown from "../ui/customDropDown";
import { relative } from "path";
import CustomToolTip from "../ui/customToolTip";
import DownCaretIcon from "../ui/down-caret";
import { CloudCog } from "lucide-react";
import onBoardingService from "@/services/api/onBoardingService";
import { updateLoadingDetails } from "@/store/slices/LoadingSlice";

const defaultB2bIdOptions = [
  { value: "BBPSZAPP234", label: "BBPSZAPP234" },
  { value: "BBPSZAPP235", label: "BBPSZAPP235" },
  { value: "BBPSZAPP236", label: "BBPSZAPP236" },
  { value: "customise", label: "Customise" },
];

// const fetchedB2bId = []

const dummy_li = ["-", "x", "o"];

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
  const { mobileNumber } = useAppSelector((state) => state.auth);
  const [error, setError] = React.useState([]);
  const [permaDisable, setPremaDisable] = React.useState(false);
  const [dropDownDisplay, setDropDownDisplay] = useState(dropDownInitialState);
  const [dropDownValue, setDropDownValue] = useState({
    text1: "",
    dropDown1: "",
    dropDown2: "",
    text2: "",
    text3: "",
  });
  const dispatch = useAppDispatch()
  // const [dropDown1, setDropDown1]


  console.log('----------------------------- see business details',businessDetails)

  useEffect(() => {
    const getB2bId = async () => {
      const res = await onBoardingService.generateB2bId();
      res.data.push("customise");
      setFetchedB2bId(res.data);
      console.log(
        "-------------------------",
        res.data,
        "############################"
      );
    };
    getB2bId();
  }, []);

  //  function getB2bId(){
  //     generateB2bId().then((res)=>{
  //       console.log(res)
  //     })

  //     // const parsedResponse = JSON.parse(response);

  //   }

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
      console.log("------------------------------------,if Block");
      setPremaDisable(true);
      event.preventDefault();
      return;
    }
    console.log("------------------------------------,verifyCustomB2bId");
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

    const finalCustB2BId =
      dropDownValue.text1 +
      dropDownValue.dropDown1 +
      dropDownValue.text2 +
      dropDownValue.dropDown2 +
      dropDownValue.text3;
    console.log(finalCustB2BId);

    setIsVerifying(true);
    dispatch(updateLoadingDetails({isLoading: true}))
    const verifyResp = await onBoardingService.verifyCustomId({
      b2bId: finalCustB2BId,
    });
    await new Promise((resolve) => setTimeout(resolve, 5000));

    if (verifyResp.status == 200) {
      console.log(
        "------------------------------------,verifyResp.statusCode == 200"
      );
      onVerify(true);
      onVerifyComplete(true);
      setIsVerified(true);

      //   // geoCode: window.localStorage.getItem("location"),
      // });
    } else {
      onVerify(false);
      setIsVerified(false);
    }
    setIsVerifying(false);
    dispatch(updateLoadingDetails({isLoading: false}))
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
          "The B2B ID already exists. Please retry new combination.",
        success: false,
      });
    }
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
    console.log(
      "----------------------------------------------",
      dropDownValue
    );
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
          <div className="flex mt-4 items-start justify-evenly">
            <div className="w-[74px]">
              <ValidatedInput
                className="bg-[var(--color-neutral-100)] text-[var(--color-text)] text-base border-none placeholder:text-[var(--color-neutral-500)] w-[74px] h-[48px] rounded-[9px] inline-block"
                placeholder="Enter custom B2B ID"
                value={dropDownValue.text1}
                onChange={(event) => handleCustomB2bIdChange(event, "text1")}
                pattern={B2BID_REGEX}
                errorMessages={{}}
                errorClassName="border-[var(--color-error)]"
                addError={isError}
                removErr={removError}
              />
              <p className="text-center">Prefix</p>
            </div>
            <CustomDropDown
              dropDownDisplay={dropDownDisplay.dropDown1}
              handleDropDown={handleDropDown}
              dropDownValue={dropDownValue.dropDown1}
              dummy_li={dummy_li}
              handleClcik={handleClcik}
              dropDownName="dropDown1"
            />
           
            <div className="w-[74px]">
              <ValidatedInput
                className="bg-[var(--color-neutral-100)] text-[var(--color-text)] text-base border-none placeholder:text-[var(--color-neutral-500)] w-[74px] h-[48px] rounded-[9px] inline-block"
                placeholder="Enter custom B2B ID"
                value={dropDownValue.text2}
                onChange={(event) => handleCustomB2bIdChange(event, "text2")}
                pattern={B2BID_REGEX}
                errorMessages={{}}
                errorClassName="border-[var(--color-error)]"
                addError={isError}
                removErr={removError}
              />
              <p className="text-center">Main Identifier</p>
            </div>

            <CustomDropDown
              dropDownDisplay={dropDownDisplay.dropDown2}
              handleDropDown={handleDropDown}
              dropDownValue={dropDownValue.dropDown2}
              dummy_li={dummy_li}
              handleClcik={handleClcik}
              dropDownName="dropDown2"
            />
            <div className="w-[74px]">
              <ValidatedInput
                className="bg-[var(--color-neutral-100)] text-[var(--color-text)] text-base border-none placeholder:text-[var(--color-neutral-500)] w-[74px] h-[48px] rounded-[9px] inline-block"
                placeholder="Enter custom B2B ID"
                value={dropDownValue.text3}
                onChange={(event) => handleCustomB2bIdChange(event, "text3")}
                pattern={B2BID_REGEX}
                errorMessages={{}}
                errorClassName="border-[var(--color-error)]"
                addError={isError}
                removErr={removError}
              />
              <p className="text-center">Suffix</p>
            </div>
            <div className="flex flex-col justify-center h-[48px]">
              <CustomToolTip />
            </div>
          </div>
          <div className="ml-auto w-[121px]">
            <button
              type="button"
              onClick={verifyCustomB2bId}
              disabled={isVerifying || permaDisable}
              className="bg-transparent border-none p-0 m-0 text-blue-600 underline underline-offset-4 hover:text-blue-800 min-w-[120px] mt-[20px]"
            >
              {(isVerified && "Verified") ||
                (isVerifying ? "Verifying..." : "Verify B2B ID")}
            </button>
          </div>
        </div>
      )}
      <script src="../path/to/flowbite/dist/flowbite.min.js"></script>
    </div>
  );
};

export default B2bIdSection;
