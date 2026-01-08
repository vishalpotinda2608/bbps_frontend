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

/* ---------- SAFE VALIDATION HANDLERS ---------- */
const noop = () => {};

/* ---------- COMPONENT ---------- */
const OtherDetailsForm = ({
  value,
  isEdit,
  onChange,
}: {
  value: OtherDetailsFormData;
  isEdit: boolean;
  onChange: (data: OtherDetailsFormData) => void;
}) => {
  const [form, setForm] = useState<OtherDetailsFormData>(value);

  /* Sync parent → child */
  useEffect(() => {
    setForm(value);
  }, [value]);

  /* Emit changes */
  useEffect(() => {
    onChange(form);
  }, [form]);

  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Alternate Contact Number */}
      <label className="block text-[15px] font-semibold ">
        Alternate Contact Number
      </label>
      <ValidatedInput
        className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
        name="contactNumber"
        value={form.contactNumber}
        onChange={handleInput}
        disabled={isEdit}
        placeholder="Alternate Contact Number"
        pattern={MOBILE_REGEX}
        addError={noop}
        removErr={noop}
      />

      {/* Secondary Email */}
      <label className="block mb-1 text-[15px] font-semibold">
        Secondary Email ID
      </label>
      <ValidatedInput
        className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
        name="secondaryEmail"
        value={form.secondaryEmail}
        onChange={handleInput}
        disabled={isEdit}
        placeholder="Secondary Email ID"
        pattern={EMAIL_REGEX}
        addError={noop}
        removErr={noop}
      />

      {/* CIN */}
      <label className="block mb-1 text-[15px] font-semibold ">CIN</label>

      <ValidatedInput
        className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
        name="cin"
        value={form.cin}
        onChange={handleInput}
        disabled={isEdit}
        placeholder="CIN"
        pattern={CIN_REGEX}
        addError={noop}
        removErr={noop}
      />

      {/* DIN */}
      <label className="block mb-1 text-[15px] font-semibold ">DIN</label>

      <ValidatedInput
        className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
        name="din"
        value={form.din}
        onChange={handleInput}
        disabled={isEdit}
        placeholder="DIN"
        pattern={DIN_REGEX}
        addError={noop}
        removErr={noop}
      />
    </div>
  );
};

export default OtherDetailsForm;
