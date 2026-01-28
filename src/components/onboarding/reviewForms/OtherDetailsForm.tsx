import React, { useEffect, useState } from "react";
import { ValidatedInput } from "@/components/ui/validated-input";
import {
  CIN_REGEX,
  DIN_REGEX,
  EMAIL_REGEX,
  MOBILE_REGEX,
} from "@/constants/regex";

/* ---------- TYPES ---------- */
export interface OtherDetailsFormData {
  contactNumber: string;
  secondaryEmail: string;
  cin: string;
  din: string;
}

/* ---------- COMPONENT ---------- */
const OtherDetailsForm = ({
  value,
  isEdit,
  onChange,
  onError,
}: {
  value: OtherDetailsFormData;
  isEdit: boolean;
  onChange: (data: OtherDetailsFormData) => void;
  onError: (data: string[]) => void;
}) => {
  const [errors, setErrors] = useState<string[]>([]);


  useEffect(()=>{
    onError(errors)
  },[errors])

  /* ---------- ERROR HANDLERS ---------- */
  const addError = (field: string) => {
    setErrors((prev) => (prev.includes(field) ? prev : [...prev, field]));
  };

  const removeError = (field: string) => {
    setErrors((prev) => prev.filter((f) => f !== field));
  };

  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value: inputValue } = e.target;
    onChange({
      ...value,
      [name]: inputValue,
    });
  };

  // Optional: useful for submit button disable
  const hasError = errors.length > 0;

  return (
    <div className="flex flex-col gap-4">
      {/* Alternate Contact Number */}
      <label className="block text-[15px] font-semibold">
        Alternate Contact Number
      </label>
      <ValidatedInput
        className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
        name="contactNumber"
        value={value.contactNumber}
        onChange={handleInput}
        disabled={isEdit}
        placeholder="Alternate Contact Number"
        pattern={MOBILE_REGEX}
        addError={() => addError("contactNumber")}
        removErr={() => removeError("contactNumber")}
      />

      {/* Secondary Email */}
      <label className="block mb-1 text-[15px] font-semibold">
        Secondary Email ID
      </label>
      <ValidatedInput
        className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
        name="secondaryEmail"
        value={value.secondaryEmail}
        onChange={handleInput}
        disabled={isEdit}
        placeholder="Secondary Email ID"
        pattern={EMAIL_REGEX}
        addError={() => addError("secondaryEmail")}
        removErr={() => removeError("secondaryEmail")}
      />

      {/* CIN */}
      <label className="block mb-1 text-[15px] font-semibold">CIN</label>
      <ValidatedInput
        className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
        name="cin"
        value={value.cin}
        onChange={handleInput}
        disabled={isEdit}
        placeholder="CIN"
        pattern={CIN_REGEX}
        addError={() => addError("cin")}
        removErr={() => removeError("cin")}
      />

      {/* DIN */}
      <label className="block mb-1 text-[15px] font-semibold">DIN</label>
      <ValidatedInput
        className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
        name="din"
        value={value.din}
        onChange={handleInput}
        disabled={isEdit}
        placeholder="DIN"
        pattern={DIN_REGEX}
        addError={() => addError("din")}
        removErr={() => removeError("din")}
      />
    </div>
  );
};

export default OtherDetailsForm;
