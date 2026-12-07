import React, { useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerTrigger,
  DrawerContent,
  DrawerClose,
  DrawerTitle,
} from "@/components/ui/drawer";
import DownCaretIcon from "@/components/ui/down-caret";
import onBoardingService from "@/services/onBoardingService";
import { ALPHABET_REGEX } from "@/constants/regex";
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
import { Underline } from "lucide-react";
import { isMockMode } from "@/mock";

// Business Identifier Options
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

// Validation regex and examples for each document type
export const businessIdentifierValidation = {
  GSTIN: {
    regex: /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/,
    example: "27ABCDE1234F1Z5",
  },
  UDYAM: {
    regex: /^UDYAM-[A-Z]{2}-\d{2}-\d{7}$/,
    example: "UDYAM-MH-12-1234567",
  },
  TAN: {
    regex: /^[A-Z]{4}[0-9]{5}[A-Z]$/,
    example: "ABCD12345E",
  },
  IEC: {
    regex: /^\d{10}$/,
    example: "1234567890",
  },
  FSSAI: {
    regex: /^\d{14}$/,
    example: "12345678901234",
  },
  "SHOP ESTABLISHMENT CERTIFICATE": {
    regex: /^[A-Z0-9/-]{6,30}$/,
    example: "MH-SHOP-2024-001",
  },
  "FACTORY LICENSE NUMBER": {
    regex: /^[A-Z0-9/-]{6,25}$/,
    example: "FACT/LIC/2023/0098",
  },
  "DRUG LICENSE NUMBER": {
    regex: /^[A-Z0-9/-]{6,30}$/,
    example: "DL/20B/123456",
  },
  "TOURISM LICENSE NUMBER": {
    regex: /^[A-Z0-9/-]{6,30}$/,
    example: "MH-TOUR-2022-45",
  },
  FDA: {
    regex: /^[A-Z0-9/-]{6,25}$/,
    example: "MH-FDA-7788",
  },
  "HEALTH AND TRADE LICENSE NUMBER": {
    regex: /^[A-Z0-9/-]{6,30}$/,
    example: "HTL/2024/123456",
  },
  "LABOR LICENSE NUMBER": {
    regex: /^[A-Z0-9/-]{6,30}$/,
    example: "MH-LAB-2023-88",
  },
  "BROADCASTING AND TELECOM LICENSE NUMBER": {
    regex: /^[A-Z0-9/-]{6,30}$/,
    example: "DOT-TEL-2021-456",
  },
};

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
  const { businessIdentifier, businessDetails } = useAppSelector(
    (state) => state.onboarding,
  );

  console.log(businessIdentifier)

  const [identifierDrawer, setIdentifierDrawer] = React.useState(false);
  const [priIdentifierDrawer, setPriIdentifierDrawer] = React.useState(false);
  const [notShowSubm, setNotShowSubm] = React.useState(true);
  const [error, setError] = React.useState<string[]>([]);

  const [identifierValue, setIdentifierValue] = React.useState({
    priDocumentType: businessIdentifier.priDocumentType || "",
    priDocumentId: businessIdentifier.priDocumentId || "",
    priRegisteredName: businessIdentifier.priRegisteredName || "",
    othDocumentType: businessIdentifier.othDocumentType || "",
    othDocumentId: businessIdentifier.othDocumentId || "",
    othRegisteredName: businessIdentifier.othRegisteredName || "",
  });

  // Helper to get validation details (regex + example)
  const getValidationForType = (type: string) => {
    return (
      businessIdentifierValidation[
        type as keyof typeof businessIdentifierValidation
      ] || null
    );
  };

  // Initial error setup for required fields
  useEffect(() => {
    if (isMockMode) {
      setError([]);
      return;
    }
    const requiredFields = [
      "priDocumentType",
      "othDocumentType",
      "priDocumentId",
      "othDocumentId",
    ];
    const emptyFields = requiredFields.filter(
      (field) => !identifierValue[field as keyof typeof identifierValue],
    );
    setError(emptyFields);
  }, []);

  useEffect(() => {
    if (isMockMode) {
      setError([]);
      return;
    }
    const newErrors: string[] = [];

    if (!identifierValue.priDocumentType) newErrors.push("priDocumentType");
    if (!identifierValue.othDocumentType) newErrors.push("othDocumentType");
    if (!identifierValue.priDocumentId) newErrors.push("priDocumentId");
    if (!identifierValue.othDocumentId) newErrors.push("othDocumentId");

    setError(newErrors);
  }, [identifierValue]);

  const handleClear = () => {
    setError([
      "priDocumentType",
      "othDocumentType",
      "priDocumentId",
      "othDocumentId",
    ]);
    setNotShowSubm(true);
    setIdentifierValue({
      priDocumentType: "",
      priDocumentId: "",
      priRegisteredName: "",
      othDocumentType: "",
      othDocumentId: "",
      othRegisteredName: "",
    });
  };

  const addError = (fieldName: string) => {
    if (!error.includes(fieldName)) {
      setError((prev) => [...prev, fieldName]);
    }
  };

  const removeError = (fieldName: string) => {
    setError((prev) => prev.filter((val) => val !== fieldName));
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setNotShowSubm(true);
    setIdentifierValue((prev) => ({
      ...prev,
      [name]: value.trimStart(), // optional: prevent leading spaces
    }));

    // Real-time validation for Document IDs
    if (name === "priDocumentId" && identifierValue.priDocumentType) {
      const validation = getValidationForType(identifierValue.priDocumentType);
      if (validation && validation.regex.test(value)) {
        removeError("priDocumentId");
      } else if (value) {
        addError("priDocumentId");
      }
    }

    if (name === "othDocumentId" && identifierValue.othDocumentType) {
      const validation = getValidationForType(identifierValue.othDocumentType);
      if (validation && validation.regex.test(value)) {
        removeError("othDocumentId");
      } else if (value) {
        addError("othDocumentId");
      }
    }
  };

  const handleDrawerChange = (
    field: "priDocumentType" | "othDocumentType",
    value: string,
  ) => {
    setIdentifierValue((prev) => ({
      ...prev,
      [field]: value,
      // Clear ID when document type changes
      [field === "priDocumentType" ? "priDocumentId" : "othDocumentId"]: "",
    }));
    removeError(field);
    removeError(
      field === "priDocumentType" ? "priDocumentId" : "othDocumentId",
    );
  };

  const handleContinue = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!isMockMode) {
      const requiredErrors = [
        !identifierValue.priDocumentType && "priDocumentType",
        !identifierValue.othDocumentType && "othDocumentType",
        !identifierValue.priDocumentId && "priDocumentId",
        !identifierValue.othDocumentId && "othDocumentId",
      ].filter(Boolean) as string[];

      if (requiredErrors.length > 0) {
        setError((prev) => [...new Set([...prev, ...requiredErrors])]);
        return;
      }
    }

    try {
      dispatch(updateLoadingDetails({ isLoading: true }));

      const res = await onBoardingService.addBusinessIdentifier([
        {
          businessId: businessDetails.businessId,
          documentId: identifierValue.priDocumentId,
          documentName: identifierValue.priDocumentType,
          registeredName: identifierValue.priRegisteredName,
          primaryBusinessIdentifier: true,
        },
      ]);

      const res2 = await onBoardingService.addBusinessIdentifier([
        {
          businessId: businessDetails.businessId,
          documentId: identifierValue.othDocumentId,
          documentName: identifierValue.othDocumentType,
          registeredName: identifierValue.othRegisteredName,
          primaryBusinessIdentifier: false,
        },
      ]);

      if (res.data.statusCode === 200 || res.data.statusCode === 201) {
        dispatch(updateBusinessIdentifier({ ...identifierValue,isEdit:true }));

        dispatch(
          updateErrorDetails({
            title: "Success",
            displayError: res.data.message,
            success: true,
          }),
        );
        dispatch(setCurrentStep(2));
        setActiveStep(2);
      } else {
        dispatch(
          updateErrorDetails({
            title: "Error",
            displayError: res.data.message || "Something went wrong",
            success: false,
          }),
        );
      }
    } catch (error: any) {
      dispatch(
        updateErrorDetails({
          title: "Error",
          displayError: error?.message || "Network error",
          success: false,
        }),
      );
    } finally {
      dispatch(updateLoadingDetails({ isLoading: false }));
    }
  };

  const handleUpdateContinue = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!isMockMode) {
      const requiredErrors = [
        !identifierValue.priDocumentType && "priDocumentType",
        !identifierValue.othDocumentType && "othDocumentType",
        !identifierValue.priDocumentId && "priDocumentId",
        !identifierValue.othDocumentId && "othDocumentId",
      ].filter(Boolean) as string[];

      if (requiredErrors.length > 0) {
        setError((prev) => [...new Set([...prev, ...requiredErrors])]);
        return;
      }
    }

    try {
      dispatch(updateLoadingDetails({ isLoading: true }));

      const res = await onBoardingService.updateBusinessIdentifer([
        {
          businessId: businessDetails.businessId,
          documentId: identifierValue.priDocumentId,
          documentName: identifierValue.priDocumentType,
          registeredName: identifierValue.priRegisteredName,
          primaryBusinessIdentifier: true,
        },
      ]);

      const res2 = await onBoardingService.updateBusinessIdentifer([
        {
          businessId: businessDetails.businessId,
          documentId: identifierValue.othDocumentId,
          documentName: identifierValue.othDocumentType,
          registeredName: identifierValue.othRegisteredName,
          primaryBusinessIdentifier: false,
        },
      ]);

      console.log(res)
      if (res.statusCode === 200 || res.statusCode === 201) {
        dispatch(updateBusinessIdentifier({ ...identifierValue,isEdit:true }));

        dispatch(
          updateErrorDetails({
            title: "Success",
            displayError: "Business identifier updated successfully!",
            success: true,
          }),
        );
        dispatch(setCurrentStep(2));
        setActiveStep(2);
      } else {
        dispatch(
          updateErrorDetails({
            title: "Error",
            displayError: res.message || "Something went wrong",
            success: false,
          }),
        );
      }
    } catch (error: any) {
      dispatch(
        updateErrorDetails({
          title: "Error",
          displayError: error?.message || "Network error",
          success: false,
        }),
      );
    } finally {
      dispatch(updateLoadingDetails({ isLoading: false }));
    }
  };

  return (
    <form
      className="flex flex-col gap-5 bg-[#fff] p-8 flex-1 mx-4 rounded-[10px] mt-28 mb-[130px]"
      onSubmit={handleContinue}
    >
      {/* Primary Business Identifier */}
      <label className="block text-[18px] font-semibold">
        Primary Business Identifier
        <span className="text-[#ea384c] ml-1">*</span>
      </label>

      <div>
        <label className="block mb-1 text-[15px] font-semibold">
          Document Type<span className="text-[#ea384c] ml-1">*</span>
        </label>
        <Drawer
          open={priIdentifierDrawer}
          onOpenChange={setPriIdentifierDrawer}
        >
          <DrawerTrigger asChild>
            <button
              type="button"
              className="bg-[#F3F3F3] w-full rounded-[12px] text-[#222] text-base border-none px-3 py-3 flex justify-between items-center"
            >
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
            <DrawerTitle></DrawerTitle>
            <h3 className="text-lg text-[#222] font-semibold px-2">
              Document Type
            </h3>
            <div className="flex flex-col divide-y max-h-[70vh] overflow-y-auto">
              {businessIdentifierOptions.map((option) => (
                <DrawerClose asChild key={option.value}>
                  <button
                    type="button"
                    className="w-full text-left px-5 py-3 text-base text-[#222] bg-transparent hover:bg-[#f3f3f3] flex items-center justify-between"
                    onClick={() => {
                      handleDrawerChange("priDocumentType", option.value);
                      setPriIdentifierDrawer(false);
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
        <label className="block mb-1 text-[15px] font-semibold">
          {getBusinessIdentifierLabel(identifierValue.priDocumentType) ||
            "Document"}{" "}
          ID
          <span className="text-[#ea384c] ml-1">*</span>
        </label>
        <ValidatedInput
          className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
          placeholder={`Enter ${
            getBusinessIdentifierLabel(identifierValue.priDocumentType) ||
            "Document"
          } ID`}
          value={identifierValue.priDocumentId}
          name="priDocumentId"
          onChange={handleChange}
          required
          pattern={
            identifierValue.priDocumentType
              ? getValidationForType(identifierValue.priDocumentType)?.regex
                  .source
              : undefined
          }
          errorMessages={{
            required: "Document ID is required",
            pattern: "Please enter a valid Document ID format",
          }}
          errorClassName="border-red-500"
          addError={addError}
          removErr={removeError}
        />
        {identifierValue.priDocumentType &&
          getValidationForType(identifierValue.priDocumentType)?.example && (
            <p className="text-sm text-gray-600 mt-1">
              Example:{" "}
              {getValidationForType(identifierValue.priDocumentType)?.example}
            </p>
          )}
      </div>

      <div>
        <label className="block mb-1 text-[15px] font-semibold">
          Registered Name
        </label>
        <ValidatedInput
          className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
          placeholder="Please Enter Name as per Document"
          value={identifierValue.priRegisteredName}
          name="priRegisteredName"
          onChange={handleChange}
          pattern={ALPHABET_REGEX}
          errorMessages={{
            pattern: "Only alphabets and spaces are allowed",
          }}
          errorClassName="border-red-500"
          addError={addError}
          removErr={removeError}
        />
      </div>

      <hr className="border-t-2 border-[#ccc]" />

      {/* Other Business Identifier */}
      <label className="block text-[18px] font-semibold">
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
            >
              <span
                className={
                  identifierValue.othDocumentType ? "" : "text-[#8E9196]"
                }
              >
                {getBusinessIdentifierLabel(identifierValue.othDocumentType) ||
                  "Select Document Type"}
              </span>
              <DownCaretIcon />
            </button>
          </DrawerTrigger>
          <DrawerContent className="max-h-[90vh] pb-4">
            <DrawerTitle></DrawerTitle>
            <h3 className="text-lg text-[#222] font-semibold px-2">
              Document Type
            </h3>
            <div className="flex flex-col divide-y max-h-[70vh] overflow-y-auto">
              {businessIdentifierOptions.map((option) => (
                <DrawerClose asChild key={option.value}>
                  <button
                    type="button"
                    className="w-full text-left px-5 py-3 text-base text-[#222] bg-transparent hover:bg-[#f3f3f3] flex items-center justify-between"
                    onClick={() => {
                      handleDrawerChange("othDocumentType", option.value);
                      setIdentifierDrawer(false);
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
        <label className="block mb-1 text-[15px] font-semibold">
          {getBusinessIdentifierLabel(identifierValue.othDocumentType) ||
            "Document"}{" "}
          ID
          <span className="text-[#ea384c] ml-1">*</span>
        </label>
        <ValidatedInput
          className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
          placeholder={`Enter ${
            getBusinessIdentifierLabel(identifierValue.othDocumentType) ||
            "Document"
          } ID`}
          value={identifierValue.othDocumentId}
          name="othDocumentId"
          onChange={handleChange}
          required
          pattern={
            identifierValue.othDocumentType
              ? getValidationForType(identifierValue.othDocumentType)?.regex
                  .source
              : undefined
          }
          errorMessages={{
            required: "Document ID is required",
            pattern: "Please enter a valid Document ID format",
          }}
          errorClassName="border-red-500"
          addError={addError}
          removErr={removeError}
        />
        {identifierValue.othDocumentType &&
          getValidationForType(identifierValue.othDocumentType)?.example && (
            <p className="text-sm text-gray-600 mt-1">
              Example:{" "}
              {getValidationForType(identifierValue.othDocumentType)?.example}
            </p>
          )}
      </div>

      <div>
        <label className="block mb-1 text-[15px] font-semibold">
          Registered Name
        </label>
        <ValidatedInput
          className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
          placeholder="Please Enter Name as per Document"
          value={identifierValue.othRegisteredName}
          name="othRegisteredName"
          onChange={handleChange}
          pattern={ALPHABET_REGEX}
          errorMessages={{
            pattern: "Only alphabets and spaces are allowed",
          }}
          errorClassName="border-red-500"
          addError={addError}
          removErr={removeError}
        />
      </div>

      {/* Footer Buttons */}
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

        {!businessIdentifier.isEdit ? (
          <Button
            type="submit"
            size="lg"
            disabled={error.length > 0}
            className="flex-1 bg-[#0E7077] hover:bg-[#0E7077] text-white font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Save & Proceed
          </Button>
        ) : (
          <Button
            type="button"
            onClick={handleUpdateContinue}
            size="lg"
            disabled={error.length > 0}
            className="flex-1 bg-[#0E7077] hover:bg-[#0E7077] text-white font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Update & Proceed
          </Button>
        )}
      </div>

      <BBPSNPSTFooter />
    </form>
  );
};

export default OnboardingBusinessIdentifier;
