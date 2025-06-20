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
      // // FIXME:
      // toast({
      //   variant: "destructive",
      //   title: "Error",
      //   description: "Please enter a valid B2B ID to verify",
      // });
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
      // geoCode: window.localStorage.getItem("location"),
    });
    await new Promise((resolve) => setTimeout(resolve, 5000));

    // const res = await onBoardingService.generateCustomId({
    //   mobileNumber: mobileNumber,
    //   customB2BId: customB2bId,
    //   geoCode: window.localStorage.getItem("location"),
    // });
    console.log("-----------------------------------------------", verifyResp);
    // setIsVerifying(false);
    if (verifyResp.status == 200) {
      console.log(
        "------------------------------------,verifyResp.statusCode == 200"
      );
      onVerify(true);
      onVerifyComplete(true);
      setIsVerified(true);

      // const res = await onBoardingService.generateCustomId({
      //   mobileNumber: mobileNumber,
      //   customB2BId: finalCustB2BId,
      //   // geoCode: window.localStorage.getItem("location"),
      // });
    } else {
      onVerify(false);
      setIsVerified(false);
    }
    setIsVerifying(false);
    dispatch(updateLoadingDetails({isLoading: false}))
    // setIsVerifying(true);
    // Simulate API call to verify B2B ID
    // await new Promise((resolve) => setTimeout(resolve, 5000));

    // For demo purposes, let's consider IDs containing "USED" as already taken
    const isUnique = !finalCustB2BId.includes("USED");

    if (isUnique) {
      // // FIXME:
      // toast({
      //   title: "Success",
      //   description: "B2B ID is available",
      // });
      errorInfo({
        title: "Success!",
        errorMessage: "B2B ID is available.",
        success: true,
      });
      onChange(finalCustB2BId);
    } else {
      // // FIXME:
      // toast({
      //   variant: "destructive",
      //   title: "Error",
      //   description: "The B2B ID already exists. Please retry new combination.",
      // });
      errorInfo({
        title: "Error!",
        errorMessage:
          "The B2B ID already exists. Please retry new combination.",
        success: false,
      });
    }
    // setIsVerifying(false);
  };

  const handleRadioChange = (newValue: string) => {
    if (newValue === "customise") {
      // When customise is selected, don't update the value yet
      // Wait until they verify a custom ID
      // // FIXME:
      onChange("customise");
      setCustomB2bId(true);
      onCustomise(true);
    } else {
      // For predefined options, update the value directly
      console.log(
        "Breaking---------------------------------------------------------------code"
      );
      onChange(newValue);
      onCustomise(false);
      setCustomB2bId(false);
    }
  };

  // const rando = <img src={arrowSvg}></img>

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

  // useEffect(() => {
  //   const newElement = document.getElementById("newPare")
  //   const element = document.getElementById("elementChange")

  //   newElement.appendChild(element)
  // },[])

  return (
    <div id="newPare">
      <label className="block mb-2 text-[15px] font-semibold text-[var(--color-text)]">
        B2B ID<span className="text-[var(--color-error)] ml-1">*</span>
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
          {/* <div className="flex bg-red-200 mt-4 items-center justify-evenly"> */}
          {/* bg-red-200 */}
          <div className="flex mt-4 items-start justify-evenly">
            {/* // FIXME: */}
            {/* <div className="flex space-x-2"> */}
            <div className="w-[74px]">
              <ValidatedInput
                className="bg-[var(--color-neutral-100)] text-[var(--color-text)] text-base border-none placeholder:text-[var(--color-neutral-500)] w-[74px] h-[48px] rounded-[9px] inline-block"
                placeholder="Enter custom B2B ID"
                value={dropDownValue.text1}
                onChange={(event) => handleCustomB2bIdChange(event, "text1")}
                pattern={B2BID_REGEX}
                // required
                errorMessages={{}}
                // {{
                //   required: " B2BID is required",
                //   pattern: "B2BID must be 1–100 characters without \\ or \\.",
                // }}
                errorClassName="border-[var(--color-error)]"
                addError={isError}
                removErr={removError}
              />
              <p className="text-center">Prefix</p>
            </div>
            {/* <div className="bg-[var(--color-neutral-100)] text-[var(--color-text)] text-base border-none w-[27px] h-[48px] rounded-[9px] m-0"> */}
            {/* <select id="fruits" value={selectedOption} onChange={handleChange}> */}
            {/* {(dropDownDisplay.dropDown1 && <div className="bg-[var(--color-neutral-100)] text-[var(--color-text)] text-base border-none w-[27px] h-[48px] rounded-[9px] m-0 flex justify-center items-center" onClick={() => handleDropDown("dropDown1")}><img src={arrowSvg} className="w-[60%]"></img></div>) ||
              <select id="fruits" className="bg-[var(--color-neutral-100)] text-[var(--color-text)] text-base border-none w-[27px] h-[48px] rounded-[9px] m-0 appearance-none" onClick={handleClcik}>
            <img src={arrowSvg}></img> */}
            {/* <div>{rando}</div> */}
            {/* <option value={}><img src={arrowSvg}></img></option> */}
            {/* <option value="-">-</option>
                <option value="x">x</option>
                <option value="o">o</option>
              </select>} */}
            {/* </div> */}
            {/* // FIXME: */}
            {/* <div
              id="elementChange"
              style={{
                position: "relative",
              }}
            >
              <button
                className={`bg-[var(--color-neutral-100)] text-[var(--color-text)] text-base border-none w-[27px] h-[48px] ${
                  dropDownDisplay.dropDown1
                    ? "rounded-tr-[9px] rounded-tl-[9px]"
                    : "rounded-[9px]"
                } m-0 flex justify-center items-center`}
                type="button"
                onClick={() => handleDropDown("dropDown1")}
              >
                {dropDownValue.dropDown1 != "" ? `${dropDownValue.dropDown1}` : <img src={arrowSvg} className="w-[60%]"></img>}
              </button>
              {dropDownDisplay.dropDown1 && (
                <ul
                  className={`bg-[var(--color-neutral-100)] text-[var(--color-text)] text-base border-none h-[48px] m-0 flex-col justify-center items-center`}
                  style={{
                    position: "absolute",
                    bottom: -47,
                    // background: "green",
                    // padding: 10,
                  }}
                >
                  {dummy_li.map((valu) => (
                    <li
                      className={`bg-[var(--color-neutral-100)] text-[var(--color-text)] text-base border-none w-[27px] ${
                        dummy_li[dummy_li.length - 1] == valu &&
                        "rounded-br-[9px] rounded-bl-[9px]"
                      } text-center`}
                      key={valu}
                      onClick={() => handleClcik(valu,"dropDown1")}
                    >
                      {valu}
                    </li>
                  ))}
                </ul>
              )}
            </div> */}
            {/* // FIXME: */}
            {/* <select className="bg-[var(--color-neutral-100)] text-[var(--color-text)] text-base border-none w-[27px] h-[48px] rounded-[9px] m-0 appearance-none">
              <option value="-">-</option>
              <option value="x">x</option>
              <option value="o">o</option>
            </select> */}
            <CustomDropDown
              dropDownDisplay={dropDownDisplay.dropDown1}
              handleDropDown={handleDropDown}
              dropDownValue={dropDownValue.dropDown1}
              dummy_li={dummy_li}
              handleClcik={handleClcik}
              dropDownName="dropDown1"
            />
            {/* // FIXME: */}
            {/* <div
              id="elementChange"
              style={{
                position: "relative",
              }}
            >
              <button
                className={`bg-[var(--color-neutral-100)] hover:bg-[var(--color-neutral-200)] text-[var(--color-text)] text-base border-none w-[74px] h-[48px] ${
                  dropDownDisplay.dropDown2
                    ? "rounded-tr-[9px] rounded-tl-[9px]"
                    : "rounded-[9px]"
                } m-0 flex justify-between items-between items-center`}
                type="button"
                onClick={() => handleDropDown("dropDown2")}
              >
                {
                  <div className="flex w-full justify-around items-between">
                    <p
                      className={`${
                        dropDownValue.dropDown2
                          ? "text-[var(--color-text)]"
                          : "text-[var(--color-neutral-500)]"
                      }`}
                    >
                      {dropDownValue.dropDown2 != ""
                        ? `${dropDownValue.dropDown2}`
                        : "Select"}
                    </p>
                    <div className="flex items-center">
                      <DownCaretIcon />
                    </div>
                  </div>
                }
              </button>
              <p
                className="text-center"
                style={{
                  position: "absolute",
                  bottom: -47,
                }}
              >
                Main Identifier
              </p>
              {dropDownDisplay.dropDown2 && (
                <ul
                  className={`bg-[var(--color-neutral-100)] text-[var(--color-text)] text-base border-none w-[74px] h-[48px] m-0 flex-col justify-center items-center`}
                  style={{
                    position: "absolute",
                    bottom: -47,
                  }}
                >
                  {dummy_li.map((valu) => (
                    <li
                      className={`bg-[var(--color-neutral-100)] hover:bg-[var(--color-neutral-200)] text-[var(--color-text)] text-base border-none w-[74px] ${
                        dummy_li[dummy_li.length - 1] == valu &&
                        "rounded-br-[9px] rounded-bl-[9px]"
                      } text-center`}
                      key={valu}
                      onClick={() => handleClcik(valu, "dropDown2")}
                    >
                      {valu}
                    </li>
                  ))}
                </ul>
              )}
            </div> */}
            <div className="w-[74px]">
              <ValidatedInput
                className="bg-[var(--color-neutral-100)] text-[var(--color-text)] text-base border-none placeholder:text-[var(--color-neutral-500)] w-[74px] h-[48px] rounded-[9px] inline-block"
                placeholder="Enter custom B2B ID"
                value={dropDownValue.text2}
                onChange={(event) => handleCustomB2bIdChange(event, "text2")}
                pattern={B2BID_REGEX}
                // required
                errorMessages={{}}
                // {{
                //   required: " B2BID is required",
                //   pattern: "B2BID must be 1–100 characters without \\ or \\.",
                // }}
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
                // required
                errorMessages={{}}
                // errorMessages={{
                //   required: " B2BID is required",
                //   pattern: "B2BID must be 1–100 characters without \\ or \\.",
                // }}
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
              // variant="outline"
              onClick={verifyCustomB2bId}
              disabled={isVerifying || permaDisable}
              className="bg-transparent border-none p-0 m-0 text-blue-600 underline underline-offset-4 hover:text-blue-800 min-w-[120px] mt-[20px]"
            >
              {/* {isVerifying ? "Verifying..." : "Verify B2B ID"} */}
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
