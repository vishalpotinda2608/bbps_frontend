import React, { useEffect, useState } from "react";
import {
  Drawer,
  DrawerTrigger,
  DrawerContent,
  DrawerClose,
  DrawerTitle,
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
/* ---------- VALIDATION ---------- */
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
    value: string,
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

      <label className="block mb-1 text-[15px] font-semibold">
        Document Type<span className="text-[#ea384c] ml-1">*</span>
      </label>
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

        <DrawerContent className="max-h-[80vh] pb-4">
          <DrawerTitle></DrawerTitle>

          <div className="flex flex-col divide-y max-h-[70vh] overflow-y-auto">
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
          </div>
        </DrawerContent>
      </Drawer>

      <label className="block mb-1 text-[15px] font-semibold">
        {getLabel(form.priDocumentType) || "Document"} ID
        <span className="text-[#ea384c] ml-1">*</span>
      </label>
      <ValidatedInput
        className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
        name="priDocumentId"
        value={form.priDocumentId}
        onChange={handleInput}
        disabled={isEdit}
        placeholder="Primary Document ID"
        pattern={getValidation(form.priDocumentType)?.regex.source}
        addError={noop}
        removErr={noop}
      />

      <label className="block mb-1 text-[15px] font-semibold">
        Registered Name
      </label>
      <ValidatedInput
        className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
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

      <label className="block mb-1 text-[15px] font-semibold">
        Document Type<span className="text-[#ea384c] ml-1">*</span>
      </label>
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

        <DrawerContent className="max-h-[80vh] pb-4">
          <DrawerTitle></DrawerTitle>
          <div className="flex flex-col divide-y max-h-[70vh] overflow-y-auto">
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
          </div>
        </DrawerContent>
      </Drawer>

      <label className="block mb-1 text-[15px] font-semibold">
        {getLabel(form.othDocumentType) || "Document"} ID
        <span className="text-[#ea384c] ml-1">*</span>
      </label>
      <ValidatedInput
        name="othDocumentId"
        className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
        value={form.othDocumentId}
        onChange={handleInput}
        disabled={isEdit}
        placeholder="Other Document ID"
        pattern={getValidation(form.othDocumentType)?.regex.source}
        addError={noop}
        removErr={noop}
      />

      <label className="block mb-1 text-[15px] font-semibold">
        Registered Name
      </label>
      <ValidatedInput
        name="othRegisteredName"
        className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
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
