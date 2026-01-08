import React, { useEffect, useState } from "react";
import {
  Drawer,
  DrawerTrigger,
  DrawerContent,
  DrawerClose,
} from "@/components/ui/drawer";
import DownCaretIcon from "@/components/ui/down-caret";
import { ValidatedInput } from "@/components/ui/validated-input";
import { ACCO_REGEX, ALPHABET_REGEX, IFSC_REGEX } from "@/constants/regex";

/* ---------- TYPES ---------- */
export interface BankAccountFormData {
  businessVpa: string;
  typeOfAccount: string;
  ifsc: string;
  accountNumber: string;
  beneficiaryName: string;
}

/* ---------- OPTIONS ---------- */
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

/* ---------- UTILS ---------- */
const getAccountTypeLabel = (val: string) =>
  accountTypeOptions.find((opt) => opt.value === val)?.label || "";

/* ---------- SAFE VALIDATION HANDLERS ---------- */
const noop = () => {};

/* ---------- COMPONENT ---------- */
const BankAccountForm = ({
  value,
  isEdit,
  onChange,
}: {
  value: BankAccountFormData;
  isEdit: boolean;
  onChange: (data: BankAccountFormData) => void;
}) => {
  const [form, setForm] = useState<BankAccountFormData>(value);
  const [accountTypeDrawer, setAccountTypeDrawer] = useState(false);

  /* Sync parent → child */
  useEffect(() => {
    setForm(value);
  }, [value]);

  /* Emit changes to parent */
  useEffect(() => {
    onChange(form);
  }, [form]);

  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Business VPA */}
              <label className="block text-[15px] font-semibold ">Business VPA</label>

      <ValidatedInput
              className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"

        name="businessVpa"
        value={form.businessVpa}
        onChange={handleInput}
        disabled={isEdit}
        placeholder="Business VPA"
        addError={noop}
        removErr={noop}
      />

      {/* Account Type */}
      <label className="block mb-1 text-[15px] font-semibold">
          Type of Account<span className="text-[#ea384c] ml-1">*</span>
        </label>
      <Drawer open={accountTypeDrawer} onOpenChange={setAccountTypeDrawer}>
        <DrawerTrigger asChild>
          <button
            type="button"
            disabled={isEdit}
            className="bg-[#F3F3F3] p-3 rounded-[12px] flex justify-between items-center"
          >
            {getAccountTypeLabel(form.typeOfAccount) ||
              "Select Account Type"}
            <DownCaretIcon />
          </button>
        </DrawerTrigger>

        <DrawerContent>
          {accountTypeOptions.map((opt) => (
            <DrawerClose asChild key={opt.value}>
              <button
                type="button"
                className="p-3 text-left"
                onClick={() =>
                  setForm((p) => ({ ...p, typeOfAccount: opt.value }))
                }
              >
                {opt.label}
              </button>
            </DrawerClose>
          ))}
        </DrawerContent>
      </Drawer>

      {/* IFSC */}
      <label className="block mb-1 text-[15px] font-semibold">
          IFSC<span className="text-[#ea384c] ml-1">*</span>
        </label>
      <ValidatedInput
              className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"

        name="ifsc"
        value={form.ifsc}
        onChange={handleInput}
        disabled={isEdit}
        placeholder="IFSC Code"
        pattern={IFSC_REGEX}
        addError={noop}
        removErr={noop}
      />

      {/* Account Number */}
       <label className="block mb-1 text-[15px] font-semibold ">
          Account Number<span className="text-[#ea384c] ml-1">*</span>
        </label>
      <ValidatedInput
              className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"

        name="accountNumber"
        value={form.accountNumber}
        onChange={handleInput}
        disabled={isEdit}
        placeholder="Account Number"
        pattern={ACCO_REGEX}
        addError={noop}
        removErr={noop}
      />

      {/* Beneficiary Name */}
       <label className="block mb-1 text-[15px] font-semibold ">
          Beneficiary Name<span className="text-[#ea384c] ml-1">*</span>
        </label>
      <ValidatedInput
              className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"

        name="beneficiaryName"
        value={form.beneficiaryName}
        onChange={handleInput}
        disabled={isEdit}
        placeholder="Beneficiary Name"
        pattern={ALPHABET_REGEX}
        addError={noop}
        removErr={noop}
      />
    </div>
  );
};

export default BankAccountForm;
