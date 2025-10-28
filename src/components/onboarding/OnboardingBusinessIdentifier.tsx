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
import onBoardingService from "@/services/api/onBoardingService";
import { ALPHABET_REGEX, GSTIN_REGEX } from "@/constants/regex";
import { ValidatedInput } from "../ui/validated-input";
import ErrorModal from "@/error/Error";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  setCurrentStep,
  updateBusinessIdentifier,
} from "@/store/slices/onboardingSlice";
import { updateErrorDetails } from "@/store/slices/errorSlice";
import { updateLoadingDetails } from "@/store/slices/LoadingSlice";
import BBPSNPSTFooter from "@/utils/BBPSNPSTFooter";

const businessIdentifierOptions = [
  { label: "GSTIN", value: "GSTIN" },
  { label: "UDYAM", value: "UDYAM" },
  {
    label: "SHOP ESTABLISHMENT CERTIFICATE",
    value: "SHOP ESTABLISHMENT CERTIFICATE",
  },
  { label: "TAN", value: "TAN" },
  { label: "IEC", value: "IEC" },
  { label: "FACTORY LICENSE NUMBER", value: "FACTORY LICENSE NUMBER" },
  { label: "DRUG LICENSE NUMBER", value: "DRUG LICENSE NUMBER" },
  { label: "TOURISM LICENSE NUMBER", value: "TOURISM LICENSE NUMBER" },
  { label: "FDA", value: "FDA" },
  { label: "FSSAI", value: "FSSAI" },
  {
    label: "HEALTH AND TRADE LICENSE NUMBER",
    value: "HEALTH AND TRADE LICENSE NUMBER",
  },
  { label: "LABOR LICENSE NUMBER", value: "LABOR LICENSE NUMBER" },
  {
    label: "BROADCASTING AND TELECOM LICENSE NUMBER",
    value: "BROADCASTING AND TELECOM LICENSE NUMBER",
  },
];

const requiredVals = [
  "priDocumentId",
  "othDocumentId",
  "priDocumentType",
  "othDocumentType",
];

const getBusinessIdentifierLabel = (val: string) => {
  const found = businessIdentifierOptions.find((opt) => opt.value === val);
  return found ? found.label : "";
};

const OnboardingBusinessIdentifier = ({
  activeStep,
  setActiveStep,
}: {
  activeStep: number;
  setActiveStep: (step: number) => void;
}) => {
  const dispatch = useAppDispatch();
  const { businessIdentifier } = useAppSelector((state) => state.onboarding);
  const { businessDetails } = useAppSelector((state) => state.onboarding);
  const [identifierDrawer, setIdentifierDrawer] = React.useState(false);
  const [priIentifierDrawer, setPriIdentifierDrawer] = React.useState(false);
  const [notShowSubm, setNotShowSubm] = React.useState(true);
  // const [data, setData] = React.useState("");
  const [error, setError] = React.useState([]);
  const [displayError, setDisplayError] = React.useState(null);
  const [identifierValue, setIdentifierValue] = React.useState({
    priDocumentType: businessIdentifier.priDocumentType || "",
    priDocumentId: businessIdentifier.priDocumentId || "",
    priRegisteredName: businessIdentifier.priRegisteredName || "",
    othDocumentType: businessIdentifier.othDocumentType || "",
    othDocumentId: businessIdentifier.othDocumentId || "",
    othRegisteredName: businessIdentifier.othRegisteredName || "",
  });
  const { errorDetails } = useAppSelector((state) => state.error);
  // useEffect(() => {
  //   async function getDetails() {
  //     const deatils = await onBoardingService.getBusinessIdentifier();
  //     if (deatils.documentId !== "") {
  //       console.log("---------------------------running");
  //       setNotShowSubm(false);
  //     }
  //     // setData(data)
  //     if (deatils) {
  //       setIdentifierValue({
  //         priDocumentType: deatils.pridocumentType,
  //         priDocumentId: deatils.pridocumentId,
  //         priRegisteredName: deatils.prinameOnDocument,
  //         othDocumentType: deatils.documentType,
  //         othDocumentId: deatils.documentId,
  //         othRegisteredName: deatils.nameOnDocument,
  //       });
  //     }
  //   }
  //   getDetails();
  // }, []);

  // if (errorDetails.displayError) {
  //   setTimeout(() => {
  //     dispatch(
  //       updateErrorDetails({ title: null, displayError: null, success: null })
  //     );
  //   }, 5000);
  // }

  useEffect(() => {
    if (
      identifierValue.priDocumentId == "" ||
      identifierValue.othDocumentId == "" ||
      identifierValue.priDocumentType == "" ||
      identifierValue.othDocumentType == ""
    ) {
      setError(() =>
        requiredVals.filter(
          (valu) =>
            identifierValue[valu] == "" ||
            (valu == "priDocumentType" &&
              identifierValue.priDocumentType == "") ||
            (valu == "othDocumentType" && identifierValue.othDocumentType == "")
        )
      );
    }
  }, []);

  const handleClear = () => {
    setError(requiredVals);
    setNotShowSubm(true);
    // setIdentifier("");
    setIdentifierValue({
      priDocumentType: "",
      priDocumentId: "",
      priRegisteredName: "",
      othDocumentType: "",
      othDocumentId: "",
      othRegisteredName: "",
    });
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
      dispatch(updateLoadingDetails({isLoading: true}))
      dispatch(
        updateBusinessIdentifier({
          ...identifierValue,
        })
      );
      // setDisplayError(null);
      // dispatch(updateLoadingDetails({isLoading: true}))
      updateErrorDetails({ title: null, displayError: null, success: null })

      const res = await onBoardingService.addBusinessIdentifier([
        {
          businessId: businessDetails.businessId,
          documentId: businessIdentifier.priDocumentId,
          documentName: businessIdentifier.priDocumentType,
          primaryBusinessIdentifier: true,
        },
        {
          businessId: businessDetails.businessId,
          documentId: businessIdentifier.othDocumentId,
          documentName: businessIdentifier.othRegisteredName,
          primaryBusinessIdentifier: false,
        },
      ]);

      // if(response){
      //   throw(response)
      // }
      // setDisplayError(null);
      console.log(res);
    } catch (error) {
      console.log(
        "---------------------%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%",
        error
      );
      // setDisplayError(error);
      updateErrorDetails({ title: "Error", displayError: error, success: false })
      return;
    } finally{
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
    dispatch(setCurrentStep(2));
    setActiveStep(2);
    // Send Http Request
    console.log("-----------------------------------------", identifierValue);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setNotShowSubm(true);
    setIdentifierValue((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleDrawerChange = (value: string) => {
    if (value == "priDocumentType") {
      setError((preValu) =>
        preValu.filter((valu) => valu != "priDocumentType")
      );
    } else {
      setError((preValu) =>
        preValu.filter((valu) => valu != "othDocumentType")
      );
    }
  };

  // const handleClearError = () => {
  //   setDisplayError(null);
  // };

  return (
    <form
      className="flex flex-col gap-5 bg-[#fff] p-8 flex-1 mx-4 rounded-[10px]  mt-28 mb-[130px]"
      onSubmit={handleContinue}
    >
      {/* <ErrorModal
        title="Error"
        errorMessage={displayError}
        open={displayError ? true : false}
        clearError={handleClearError}
      ></ErrorModal> */}
      <label className="block text-[18px] font-semibold ">
        Primary Business Identifier
        <span className="text-[#ea384c] ml-1">*</span>
      </label>
      <div>
        <label className="block mb-1 text-[15px] font-semibold">
          Document Type<span className="text-[#ea384c] ml-1">*</span>
        </label>
        <Drawer open={priIentifierDrawer} onOpenChange={setPriIdentifierDrawer}>
          <DrawerTrigger asChild>
            <button
              type="button"
              className="bg-[#F3F3F3] w-full rounded-[12px] text-[#222] text-base border-none px-3 py-3 flex justify-between items-center"
              onClick={() => setPriIdentifierDrawer(true)}
            >
              {/* <span className={identifier ? "" : "text-[#8E9196]"}>
                  {getBusinessIdentifierLabel(identifier) ||
                    "Select Document Type"}
                </span> */}
              <span
                className={
                  identifierValue.priDocumentType ? "" : "text-[#8E9196]"
                }
              >
                {getBusinessIdentifierLabel(identifierValue.priDocumentType) ||
                  "Select Document Type"}
              </span>
              <DownCaretIcon />
            </button>
          </DrawerTrigger>
          <DrawerContent className="max-h-[90vh] pb-4">
            <h3 className="text-lg text-[#222] font-semibold px-2">
              Document Type
            </h3>
            <div className="flex flex-col divide-y max-h-[70vh]  overflow-y-auto">
              {businessIdentifierOptions.map((option) => (
                <DrawerClose asChild key={option.value}>
                  <button
                    type="button"
                    className="w-full text-left px-5 py-3 text-base text-[#222] bg-transparent hover:bg-[#f3f3f3] flex items-center justify-between"
                    onClick={() => {
                      // setIdentifier(option.value);
                      setIdentifierValue((prev) => ({
                        ...prev,
                        priDocumentType: option.value,
                      }));
                      setPriIdentifierDrawer(false);
                      handleDrawerChange("priDocumentType");
                    }}
                  >
                    <span>{option.label}</span>
                    {identifierValue.priDocumentType === option.value && (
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
        <label className="block mb-1 text-[15px] font-semibold ">
          {identifierValue.priDocumentType
            ? getBusinessIdentifierLabel(identifierValue.priDocumentType)
            : "Document"}{" "}
          ID
          <span className="text-[#ea384c] ml-1">*</span>
        </label>
        <ValidatedInput
          className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
          placeholder={`Please Enter ${
            identifierValue.priDocumentType
              ? getBusinessIdentifierLabel(identifierValue.priDocumentType)
              : "Document"
          } ID`}
          value={identifierValue.priDocumentId}
          name="priDocumentId"
          // onChange={(e) => setIdentifierValue(e.target.value)}
          onChange={handleChange}
          required
          pattern={GSTIN_REGEX}
          errorMessages={{
            required: "Document Id is required",
            pattern: "Please enter a valid document Id",
          }}
          errorClassName="border-red-500"
          addError={isError}
          removErr={removError}
        />
      </div>
      <div>
        <label className="block mb-1 text-[15px] font-semibold ">
          Registered Name
        </label>
        <ValidatedInput
          className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
          placeholder="Please Enter Name as per Document"
          value={identifierValue.priRegisteredName}
          // onChange={(e) => setIdentifierValue(e.target.value)}
          onChange={handleChange}
          name="priRegisteredName"
          pattern={ALPHABET_REGEX}
          errorMessages={{
            required: "Registered name is required",
            pattern: "Please enter a valid name",
          }}
          errorClassName="border-red-500"
          addError={isError}
          removErr={removError}
        />
      </div>

      <hr className="border-t-2 border-[#ccc]" />
      <label className="block text-[18px] font-semibold ">
        Other Business Identifier
        <span className="text-[#ea384c] ml-1">*</span>
      </label>
      <div>
        <label className="block mb-1 text-[15px] font-semibold">
          Document Type<span className="text-[#ea384c] ml-1">*</span>
        </label>
        <Drawer open={identifierDrawer} onOpenChange={setIdentifierDrawer}>
          <DrawerTrigger asChild>
            <button
              type="button"
              className="bg-[#F3F3F3] w-full rounded-[12px] text-[#222] text-base border-none px-3 py-3 flex justify-between items-center"
              onClick={() => setIdentifierDrawer(true)}
            >
              {/* <span className={identifier ? "" : "text-[#8E9196]"}>
                  {getBusinessIdentifierLabel(identifier) ||
                    "Select Document Type"}
                </span> */}
              <span
                className={
                  identifierValue.othDocumentId ? "" : "text-[#8E9196]"
                }
              >
                {identifierValue.othDocumentType || "Select Document Type"}
              </span>
              <DownCaretIcon />
            </button>
          </DrawerTrigger>
          <DrawerContent className="max-h-[90vh] pb-4">
            <h3 className="text-lg text-[#222] font-semibold px-2">
              Document Type
            </h3>
            <div className="flex flex-col divide-y max-h-[70vh]  overflow-y-auto">
              {businessIdentifierOptions.map((option) => (
                <DrawerClose asChild key={option.value}>
                  <button
                    type="button"
                    className="w-full text-left px-5 py-3 text-base text-[#222] bg-transparent hover:bg-[#f3f3f3] flex items-center justify-between"
                    onClick={() => {
                      // setIdentifier(option.value);
                      setIdentifierValue((prev) => ({
                        ...prev,
                        othDocumentType: option.value,
                      }));
                      setIdentifierDrawer(false);
                      handleDrawerChange("othDocumentType");
                    }}
                  >
                    <span>{option.label}</span>
                    {identifierValue.othDocumentType === option.value && (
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
        <label className="block mb-1 text-[15px] font-semibold ">
          {identifierValue.othDocumentType
            ? getBusinessIdentifierLabel(identifierValue.othDocumentType)
            : "Document"}{" "}
          ID
          <span className="text-[#ea384c] ml-1">*</span>
        </label>
        <ValidatedInput
          className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
          placeholder={`Please Enter ${
            identifierValue.othDocumentType
              ? getBusinessIdentifierLabel(identifierValue.othDocumentType)
              : "Document"
          } ID`}
          value={identifierValue.othDocumentId}
          // onChange={(e) => setIdentifierValue(e.target.value)}
          onChange={handleChange}
          name="othDocumentId"
          required
          pattern={GSTIN_REGEX}
          errorMessages={{
            required: "Document Id is required",
            pattern: "Please enter a valid document Id",
          }}
          errorClassName="border-red-500"
          addError={isError}
          removErr={removError}
        />
      </div>
      <div>
        <label className="block mb-1 text-[15px] font-semibold ">
          Registered Name
        </label>
        <ValidatedInput
          className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
          placeholder="Please Enter Name as per Document"
          value={identifierValue.othRegisteredName}
          // onChange={(e) => setIdentifierValue(e.target.value)}
          onChange={handleChange}
          name="othRegisteredName"
          pattern={ALPHABET_REGEX}
          errorMessages={{
            required: "Registered name is required",
            pattern: "Please enter a valid name",
          }}
          errorClassName="border-red-500"
          addError={isError}
          removErr={removError}
        />
      </div>
      {/* <div className="flex gap-4 mt-auto mb-3"> */}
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
          disabled={error.length > 0 && notShowSubm}
          className="flex-1 bg-[#0E7077] hover:bg-[#0E7077] text-white font-semibold"
        >
          Save & Proceed
        </Button>
      </div>
      <BBPSNPSTFooter />
    </form>
  );
};

export default OnboardingBusinessIdentifier;
