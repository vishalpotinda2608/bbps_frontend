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
import { ACCO_REGEX, ALPHABET_REGEX, IFSC_REGEX } from "@/constants/regex";
import { ValidatedInput } from "../ui/validated-input";
import onBoardingService from "@/services/onBoardingService";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  setCurrentStep,
  updateBankAccountDetails,
} from "@/store/slices/onboardingSlice";
import { updateErrorDetails } from "@/store/slices/errorSlice";
import { updateLoadingDetails } from "@/store/slices/LoadingSlice";
import BBPSNPSTFooter from "@/utils/BBPSNPSTFooter";
import { isMockMode } from "@/mock";

const accountTypeOptions = [
  { label: "SAVINGS", value: "SAVINGS" },
  { label: "CURRENT", value: "CURRENT" },
  { label: "DEFAULT", value: "DEFAULT" },
  { label: "CREDIT", value: "CREDIT" },
  { label: "OVERDRAFT", value: "OVERDRAFT" },
  { label: "LOAN", value: "LOAN" },
  { label: "CHECKING", value: "CHECKING" },
  { label: "BANKWALLET", value: "BANKWALLET" },
  { label: "SOD", value: "SOD" },
  { label: "PPI WALLET", value: "PPI WALLET" },
];

const requiredVals = ["accNumber", "ifsc", "beneficiary", "typeOfAccount"];

const getAccountTypeLabel = (val: string) => {
  const found = accountTypeOptions.find((opt) => opt.value === val);
  return found ? found.label : "";
};

const OnboardingBankAccount = ({
  activeStep,
  setActiveStep,
}: {
  activeStep: number;
  setActiveStep: (step: number) => void;
}) => {
  const [accountTypeDrawer, setAccountTypeDrawer] = React.useState(false);
  const { bankAccountDetails } = useAppSelector((state) => state.onboarding);
  const { businessDetails } = useAppSelector((state) => state.onboarding);

  console.log(bankAccountDetails);
  const [accountType, setAccountType] = React.useState(
    bankAccountDetails.typeOfAccount || "",
  );
  const dispatch = useAppDispatch();
  const [formVals, setFormVals] = React.useState({
    busVpa: bankAccountDetails.businessVpa || "",
    ifsc: bankAccountDetails.ifsc || "",
    accNumber: bankAccountDetails.accountNumber || "",
    beneficiary: bankAccountDetails.beneficiaryName || "",
  });
  const [error, setError] = React.useState([]);
  const [notShowSubm, setNotShowSubm] = React.useState(true);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setNotShowSubm(true);
    setFormVals((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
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

  const handleClear = () => {
    setError(requiredVals);
    setNotShowSubm(true);
    setFormVals({
      busVpa: "",
      ifsc: "",
      accNumber: "",
      beneficiary: "",
    });
    setAccountType("");
  };

  useEffect(() => {
    if (isMockMode) {
      setError([]);
      return;
    }
    if (
      formVals.accNumber == "" ||
      formVals.ifsc == "" ||
      formVals.beneficiary == "" ||
      accountType == ""
    ) {
      setError(() =>
        requiredVals.filter(
          (valu) =>
            formVals[valu] == "" ||
            (valu == "typeOfAccount" && accountType == ""),
        ),
      );
    }
  }, []);

  const handleContinue = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      dispatch(updateLoadingDetails({ isLoading: true }));

      updateErrorDetails({ title: null, displayError: null, success: null });

      const res = await onBoardingService.addBankDetails([
        {
          businessId: businessDetails.businessId,
          businessVpa: formVals.busVpa,
          accountType: accountType,
          ifsc: formVals.ifsc,
          accountNumber: formVals.accNumber,
          beneficiaryName: formVals.beneficiary,
          defaultAccount: true,
        },
      ]);

      if (res.data.statusCode == 200 || res.data.statusCode == 201) {
        dispatch(
          updateBankAccountDetails({
            businessVpa: formVals.busVpa,
            typeOfAccount: accountType,
            ifsc: formVals.ifsc,
            accountNumber: formVals.accNumber,
            beneficiaryName: formVals.beneficiary,
            isEdit: true,
          }),
        );
        dispatch(
          updateErrorDetails({
            title: "Success",
            displayError: "Bank details saved successfully.",
            success: true,
          }),
        );
        dispatch(setCurrentStep(4));
        setActiveStep(4);
      } else {
        dispatch(
          updateErrorDetails({
            title: "Error",
            displayError: "Failed to save bank details.",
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
      return;
    } finally {
      dispatch(updateLoadingDetails({ isLoading: false }));
    }
  };

  const handleUpdateContinue = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      dispatch(updateLoadingDetails({ isLoading: true }));

      updateErrorDetails({ title: null, displayError: null, success: null });

      const res = await onBoardingService.updateBankAccount([
        {
          businessId: businessDetails.businessId,
          businessVpa: formVals.busVpa,
          accountType: accountType,
          ifsc: formVals.ifsc,
          accountNumber: formVals.accNumber,
          beneficiaryName: formVals.beneficiary,
          defaultAccount: true,
        },
      ]);

      if (res.statusCode == 200 || res.statusCode == 201) {
        dispatch(
          updateBankAccountDetails({
            businessVpa: formVals.busVpa,
            typeOfAccount: accountType,
            ifsc: formVals.ifsc,
            accountNumber: formVals.accNumber,
            beneficiaryName: formVals.beneficiary,
            isEdit: true,
          }),
        );
        dispatch(
          updateErrorDetails({
            title: "Success",
            displayError: "Bank details updated successfully.",
            success: true,
          }),
        );
        dispatch(setCurrentStep(4));
        setActiveStep(4);
      } else {
        dispatch(
          updateErrorDetails({
            title: "Error",
            displayError: "Failed to update bank details.",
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
      return;
    } finally {
      dispatch(updateLoadingDetails({ isLoading: false }));
    }
  };

  const handleDrawerChange = () => {
    setError((preValu) => preValu.filter((valu) => valu != "typeOfAccount"));
  };

  const skipHandler = () => {
    setActiveStep(4);
    dispatch(setCurrentStep(4));
  };

  return (
    <form
      className="flex flex-col gap-5 bg-[#fff] p-8 flex-1 mx-4 rounded-[10px] mt-28 mb-[130px]"
      onSubmit={handleContinue}
    >
      <div className="flex items-center justify-between">
        <label className="block text-[15px] font-semibold ">Business VPA</label>
        <button
          onClick={skipHandler}
          className="text-[#09A0DC] underline  font-medium hover:opacity-80"
        >
          Skip
        </button>
      </div>
      <ValidatedInput
        className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
        placeholder="Enter Business VPA"
        value={formVals.busVpa}
        name="busVpa"
        onChange={handleInputChange}
        addError={isError}
        removErr={removError}
      />
      {/* Type of Account */}
      <div>
        <label className="block mb-1 text-[15px] font-semibold">
          Type of Account<span className="text-[#ea384c] ml-1">*</span>
        </label>
        <Drawer open={accountTypeDrawer} onOpenChange={setAccountTypeDrawer}>
          <DrawerTrigger asChild>
            <button
              type="button"
              className="bg-[#F3F3F3] w-full rounded-[12px] text-[#222] text-base border-none px-3 py-3 flex justify-between items-center"
              onClick={() => setAccountTypeDrawer(true)}
            >
              <span className={accountType ? "" : "text-[#8E9196]"}>
                {getAccountTypeLabel(accountType) || "Select Account Type"}
              </span>
              <DownCaretIcon />
            </button>
          </DrawerTrigger>
          <DrawerContent className="max-h-[90vh] pb-4">
            <DrawerTitle></DrawerTitle>
            <h3 className="text-lg text-[#222] font-semibold px-2">
              Select Account Type
            </h3>
            <div className="flex flex-col divide-y max-h-[70vh]  overflow-y-auto">
              {accountTypeOptions.map((option) => (
                <DrawerClose asChild key={option.value}>
                  <button
                    type="button"
                    className="w-full text-left px-5 py-3 text-base text-[#222] bg-transparent hover:bg-[#f3f3f3] flex items-center justify-between"
                    onClick={() => {
                      setAccountType(option.value);
                      setAccountTypeDrawer(false);
                      handleDrawerChange();
                    }}
                    // onChange={handleDrawerChange}
                  >
                    <span>{option.label}</span>
                    {accountType === option.value && (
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
      {/* IFSC */}
      <div>
        <label className="block mb-1 text-[15px] font-semibold">
          IFSC<span className="text-[#ea384c] ml-1">*</span>
        </label>
        <ValidatedInput
          className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
          placeholder="Please Enter IFSC"
          value={formVals.ifsc}
          name="ifsc"
          onChange={handleInputChange}
          required
          pattern={IFSC_REGEX}
          errorMessages={{
            required: "IFSC code is required",
            pattern: "Please enter a valid IFSC code",
          }}
          errorClassName="border-red-500"
          addError={isError}
          removErr={removError}
        />
      </div>
      {/* Account Number */}
      <div>
        <label className="block mb-1 text-[15px] font-semibold ">
          Account Number<span className="text-[#ea384c] ml-1">*</span>
        </label>
        <ValidatedInput
          className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
          placeholder="Please Enter Account Number"
          value={formVals.accNumber}
          name="accNumber"
          onChange={handleInputChange}
          required
          pattern={ACCO_REGEX}
          errorMessages={{
            required: "Account number is required",
            pattern: "Please enter a valid account number",
          }}
          errorClassName="border-red-500"
          addError={isError}
          removErr={removError}
        />
      </div>
      {/* Beneficiary Name */}
      <div>
        <label className="block mb-1 text-[15px] font-semibold ">
          Beneficiary Name<span className="text-[#ea384c] ml-1">*</span>
        </label>
        <ValidatedInput
          className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
          placeholder="Please Enter Beneficiary Name"
          value={formVals.beneficiary}
          name="beneficiary"
          onChange={handleInputChange}
          required
          pattern={ALPHABET_REGEX}
          errorMessages={{
            required: "Beneficiary Name name is required",
            pattern: "Please enter a valid beneficiary name",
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
        {!bankAccountDetails.isEdit ? (
          <Button
            type="submit"
            size="lg"
            disabled={error.length > 0 && notShowSubm}
            className="flex-1 bg-[#0E7077] hover:bg-[#0E7077] text-white font-semibold"
          >
            Save & Proceed
          </Button>
        ) : (
          <Button
            type="button"
            size="lg"
            onClick={handleUpdateContinue}
            disabled={error.length > 0 && notShowSubm}
            className="flex-1 bg-[#0E7077] hover:bg-[#0E7077] text-white font-semibold"
          >
            Update & Proceed
          </Button>
        )}
      </div>
      <BBPSNPSTFooter />
    </form>
  );
};

export default OnboardingBankAccount;
