import React, { useEffect, useState } from "react";
import {
  Drawer,
  DrawerTrigger,
  DrawerContent,
  DrawerClose,
} from "@/components/ui/drawer";
import DownCaretIcon from "@/components/ui/down-caret";
import { ValidatedInput } from "@/components/ui/validated-input";
import { ALPHABET_REGEX } from "@/constants/regex";

/* ---------- TYPES ---------- */
export interface BusinessIdentifierFormData {
  priDocumentType: string;
  priDocumentId: string;
  priRegisteredName: string;
  othDocumentType: string;
  othDocumentId: string;
  othRegisteredName: string;
}

/* ---------- OPTIONS ---------- */
const businessIdentifierOptions = [
  { label: "GSTIN", value: "GSTIN" },
  { label: "UDYAM", value: "UDYAM" },
  { label: "TAN", value: "TAN" },
  { label: "IEC", value: "IEC" },
  { label: "FSSAI", value: "FSSAI" },
];

/* ---------- VALIDATION ---------- */
const businessIdentifierValidation: Record<
  string,
  { regex: RegExp; example: string }
> = {
  GSTIN: {
    regex: /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/,
    example: "27ABCDE1234F1Z5",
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
};

/* ---------- UTILS ---------- */
const getLabel = (val: string) =>
  businessIdentifierOptions.find((o) => o.value === val)?.label || "";

const getValidation = (type: string) =>
  businessIdentifierValidation[type] || null;

/* ---------- NO-OP VALIDATION HANDLERS ---------- */
/* Prevents runtime crash inside ValidatedInput */
const noop = () => {};

/* ---------- COMPONENT ---------- */
const BusinessIdentifierForm = ({
  value,
  isEdit,
  onChange,
}: {
  value: BusinessIdentifierFormData;
  isEdit: boolean;
  onChange: (data: BusinessIdentifierFormData) => void;
}) => {
  const [form, setForm] = useState<BusinessIdentifierFormData>(value);
  const [priDrawer, setPriDrawer] = useState(false);
  const [othDrawer, setOthDrawer] = useState(false);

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

  const selectType = (
    key: "priDocumentType" | "othDocumentType",
    value: string
  ) => {
    setForm((prev) => ({
      ...prev,
      [key]: value,
      [key === "priDocumentType" ? "priDocumentId" : "othDocumentId"]: "",
    }));
  };

  return (
    <div className="flex flex-col gap-4">
      {/* ---------------- PRIMARY ---------------- */}
      <h3 className="text-[18px] font-bold text-[#0E7077]">
        Primary Business Identifier
      </h3>

      <Drawer open={priDrawer} onOpenChange={setPriDrawer}>
        <DrawerTrigger asChild>
          <button
            type="button"
            disabled={isEdit}
            className="bg-[#F3F3F3] p-3 rounded-[12px] flex justify-between items-center"
          >
            {getLabel(form.priDocumentType) || "Select Document Type"}
            <DownCaretIcon />
          </button>
        </DrawerTrigger>

        <DrawerContent>
          {businessIdentifierOptions.map((opt) => (
            <DrawerClose asChild key={opt.value}>
              <button
                type="button"
                className="p-3 text-left"
                onClick={() => selectType("priDocumentType", opt.value)}
              >
                {opt.label}
              </button>
            </DrawerClose>
          ))}
        </DrawerContent>
      </Drawer>

      <ValidatedInput
        name="priDocumentId"
        value={form.priDocumentId}
        onChange={handleInput}
        disabled={isEdit}
        placeholder="Primary Document ID"
        pattern={getValidation(form.priDocumentType)?.regex.source}
        addError={noop}
        removErr={noop}
      />

      <ValidatedInput
        name="priRegisteredName"
        value={form.priRegisteredName}
        onChange={handleInput}
        disabled={isEdit}
        placeholder="Registered Name"
        pattern={ALPHABET_REGEX}
        addError={noop}
        removErr={noop}
      />

      <hr />

      {/* ---------------- OTHER ---------------- */}
      <h3 className="text-[18px] font-bold text-[#0E7077]">
        Other Business Identifier
      </h3>

      <Drawer open={othDrawer} onOpenChange={setOthDrawer}>
        <DrawerTrigger asChild>
          <button
            type="button"
            disabled={isEdit}
            className="bg-[#F3F3F3] p-3 rounded-[12px] flex justify-between items-center"
          >
            {getLabel(form.othDocumentType) || "Select Document Type"}
            <DownCaretIcon />
          </button>
        </DrawerTrigger>

        <DrawerContent>
          {businessIdentifierOptions.map((opt) => (
            <DrawerClose asChild key={opt.value}>
              <button
                type="button"
                className="p-3 text-left"
                onClick={() => selectType("othDocumentType", opt.value)}
              >
                {opt.label}
              </button>
            </DrawerClose>
          ))}
        </DrawerContent>
      </Drawer>

      <ValidatedInput
        name="othDocumentId"
        value={form.othDocumentId}
        onChange={handleInput}
        disabled={isEdit}
        placeholder="Other Document ID"
        pattern={getValidation(form.othDocumentType)?.regex.source}
        addError={noop}
        removErr={noop}
      />

      <ValidatedInput
        name="othRegisteredName"
        value={form.othRegisteredName}
        onChange={handleInput}
        disabled={isEdit}
        placeholder="Registered Name"
        pattern={ALPHABET_REGEX}
        addError={noop}
        removErr={noop}
      />
    </div>
  );
};

export default BusinessIdentifierForm;
