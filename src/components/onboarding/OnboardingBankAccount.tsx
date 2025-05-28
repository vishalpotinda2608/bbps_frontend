import React from "react";
import PageLayout from "../PageLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Drawer,
  DrawerTrigger,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerClose,
} from "@/components/ui/drawer";
import DownCaretIcon from "@/components/ui/down-caret";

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

const getAccountTypeLabel = (val: string) => {
  const found = accountTypeOptions.find((opt) => opt.value === val);
  return found ? found.label : "";
};

const OnboardingBankAccount = ({ activeStep, setActiveStep }: { activeStep: number; setActiveStep: (step: number) => void }) => {
  const [accountTypeDrawer, setAccountTypeDrawer] = React.useState(false);
  const [accountType, setAccountType] = React.useState("");
  const [formVals, setFormVals] = React.useState({
    bankNick: "",
    ifsc: "",
    accNumber: "",
    beneficiary: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormVals((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleClear = () => {
    setFormVals({
      bankNick: "",
      ifsc: "",
      accNumber: "",
      beneficiary: "",
    });
    setAccountType("");
  };

  const handleContinue = (e: React.FormEvent) => {
    e.preventDefault();
    // Submit logic can be customized here
    setActiveStep(4);
  };

  return (
   
      <form
        className="flex flex-col gap-3 flex-1 mx-5 px-2 mt-5  self-center"
        onSubmit={handleContinue}
      >
        {/* Bank Nick Name and Skip */}
        <div className="flex items-center justify-between">
          <label className="block text-[15px] font-semibold ">
            Bank Nick Name
          </label>
          <button
            onClick={() => setActiveStep(4)}
            className="text-[#09A0DC] underline  font-medium hover:opacity-80"
          >
            Skip
          </button>
        </div>
        <Input
          className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
          placeholder="Enter Bank Nick Name"
          value={formVals.bankNick}
          name="bankNick"
          onChange={handleInputChange}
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
                className="bg-[#F3F3F3] w-full rounded-md text-[#222] text-base border-none px-3 py-3 flex justify-between items-center"
                onClick={() => setAccountTypeDrawer(true)}
              >
                <span className={accountType ? "" : "text-[#8E9196]"}>
                  {getAccountTypeLabel(accountType) || "Select Account Type"}
                </span>
                <DownCaretIcon />
              </button>
            </DrawerTrigger>
            <DrawerContent className="max-h-[90vh] pb-4">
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
                      }}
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
          <Input
            className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
            placeholder="Please Enter IFSC"
            value={formVals.ifsc}
            name="ifsc"
            onChange={handleInputChange}
            required
          />
        </div>
        {/* Account Number */}
        <div>
          <label className="block mb-1 text-[15px] font-semibold ">
            Account Number<span className="text-[#ea384c] ml-1">*</span>
          </label>
          <Input
            className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
            placeholder="Please Enter Account Number"
            value={formVals.accNumber}
            name="accNumber"
            onChange={handleInputChange}
            required
          />
        </div>
        {/* Beneficiary Name */}
        <div>
          <label className="block mb-1 text-[15px] font-semibold ">
            Beneficiary Name<span className="text-[#ea384c] ml-1">*</span>
          </label>
          <Input
            className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
            placeholder="Please Enter Beneficiary Name"
            value={formVals.beneficiary}
            name="beneficiary"
            onChange={handleInputChange}
            required
          />
        </div>
        {/* Actions */}
        <div className="flex gap-4 mt-2 mb-3">
          <Button
            type="button"
            variant="outline"
            size="lg"
            className="flex-1 text-[#8E9196] border-[#e1e1e1] bg-[#fff]"
            onClick={handleClear}
          >
            Clear
          </Button>
          <Button
            type="submit"
            size="lg"
            className="flex-1 bg-[#09A0DC] hover:bg-[#1eaedb] text-white font-semibold"
          >
            Save & Continue
          </Button>
        </div>
      </form>
  );
};

export default OnboardingBankAccount;
