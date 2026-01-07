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
      <ValidatedInput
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
      <ValidatedInput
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
      <ValidatedInput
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
      <ValidatedInput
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
