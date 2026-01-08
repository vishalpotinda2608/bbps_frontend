import React, { useEffect, useState } from "react";
import {
  Drawer,
  DrawerTrigger,
  DrawerContent,
  DrawerClose,
} from "@/components/ui/drawer";
import DownCaretIcon from "@/components/ui/down-caret";
import { ValidatedInput } from "@/components/ui/validated-input";
import { PIN_REGEX } from "@/constants/regex";

/* ---------- TYPES ---------- */
export interface AddressFormData {
  addressType: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  state: string;
  country: string;
  pincode: string;
}

/* ---------- CONSTANTS ---------- */
const addressTypes = [
  { value: "REGISTERED_ADDRESS", label: "REGISTERED ADDRESS" },
  { value: "CORPORATE_OFFICE", label: "CORPORATE OFFICE" },
  { value: "BRANCH_OFFICE", label: "BRANCH OFFICE" },
  { value: "HEAD_OFFICE", label: "HEAD OFFICE" },
  { value: "OTHER", label: "OTHER" },
];

const stateOptions = [
  { label: "ANDHRA PRADESH", value: "ANDHRA PRADESH" },
  { label: "DELHI", value: "DELHI" },
  { label: "KARNATAKA", value: "KARNATAKA" },
  { label: "MAHARASHTRA", value: "MAHARASHTRA" },
  { label: "TAMIL NADU", value: "TAMIL NADU" },
  { label: "TELANGANA", value: "TELANGANA" },
  { label: "WEST BENGAL", value: "WEST BENGAL" },
];

/* ---------- UTILS ---------- */
const getLabel = (list: any[], val: string) =>
  list.find((o) => o.value === val)?.label || "";

/* ---------- SAFE VALIDATION HANDLERS ---------- */
const noop = () => {};

/* ---------- COMPONENT ---------- */
const AddressForm = ({
  value,
  isEdit,
  onChange,
}: {
  value: AddressFormData;
  isEdit: boolean;
  onChange: (data: AddressFormData) => void;
}) => {
  console.log(value);
  const [form, setForm] = useState<AddressFormData>(value);
  const [typeDrawer, setTypeDrawer] = useState(false);
  const [stateDrawer, setStateDrawer] = useState(false);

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
    setForm((p) => ({ ...p, [name]: value }));
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Address Type */}
      <label className="block mb-1 text-[15px] font-semibold">
        Address Type<span className="text-[#ea384c] ml-1">*</span>
      </label>
      <Drawer open={typeDrawer} onOpenChange={setTypeDrawer}>
        <DrawerTrigger asChild>
          <button
            type="button"
            disabled={isEdit}
            className="bg-[#F3F3F3] p-3 rounded-[12px] flex justify-between"
          >
            {getLabel(addressTypes, form.addressType) || "Select Address Type"}
            <DownCaretIcon />
          </button>
        </DrawerTrigger>
        <DrawerContent>
          {addressTypes.map((opt) => (
            <DrawerClose asChild key={opt.value}>
              <button
                type="button"
                className="p-3 text-left"
                onClick={() =>
                  setForm((p) => ({ ...p, addressType: opt.value }))
                }
              >
                {opt.label}
              </button>
            </DrawerClose>
          ))}
        </DrawerContent>
      </Drawer>

      {/* Address Line 1 */}
      <label className="block mb-1 text-[15px] font-semibold">
        Address Line 1<span className="text-[#ea384c] ml-1">*</span>
      </label>
      <ValidatedInput
        className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
        name="addressLine1"
        value={form.addressLine1}
        onChange={handleInput}
        disabled={isEdit}
        placeholder="Address Line 1"
        required
        addError={noop}
        removErr={noop}
      />

      {/* Address Line 2 */}
      <label className="block mb-1 text-[15px] font-semibold">
        Address Line 2
      </label>
      <ValidatedInput
        className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
        name="addressLine2"
        value={form.addressLine2}
        onChange={handleInput}
        disabled={isEdit}
        placeholder="Address Line 2"
        addError={noop}
        removErr={noop}
      />

      {/* City */}
      <label className="block mb-1 text-[15px] font-semibold ">
        City<span className="text-[#ea384c] ml-1">*</span>
      </label>
      <ValidatedInput
        className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
        name="city"
        value={form.city}
        onChange={handleInput}
        disabled={isEdit}
        placeholder="City"
        required
        addError={noop}
        removErr={noop}
      />

      {/* State */}
      <label className="block mb-1 text-[15px] font-semibold ">
        State<span className="text-[#ea384c] ml-1">*</span>
      </label>
      <Drawer open={stateDrawer} onOpenChange={setStateDrawer}>
        <DrawerTrigger asChild>
          <button
            type="button"
            disabled={isEdit}
            className="bg-[#F3F3F3] p-3 rounded-[12px] flex justify-between"
          >
            {getLabel(stateOptions, form.state) || "Select State"}
            <DownCaretIcon />
          </button>
        </DrawerTrigger>
        <DrawerContent>
          {stateOptions.map((opt) => (
            <DrawerClose asChild key={opt.value}>
              <button
                type="button"
                className="p-3 text-left"
                onClick={() => setForm((p) => ({ ...p, state: opt.value }))}
              >
                {opt.label}
              </button>
            </DrawerClose>
          ))}
        </DrawerContent>
      </Drawer>

      {/* Country */}
      <label className="block mb-1 text-[15px] font-semibold ">Country</label>

      <ValidatedInput
        className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
        name="country"
        value={form.country}
        onChange={handleInput}
        disabled={isEdit}
        placeholder="Country"
        addError={noop}
        removErr={noop}
      />

      {/* Pincode */}
      <label className="block mb-1 text-[15px] font-semibold ">
        Pincode<span className="text-[#ea384c] ml-1">*</span>
      </label>
      <ValidatedInput
        className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
        name="pincode"
        value={form.pincode}
        onChange={handleInput}
        disabled={isEdit}
        placeholder="Pincode"
        pattern={PIN_REGEX}
        required
        addError={noop}
        removErr={noop}
      />
    </div>
  );
};

export default AddressForm;
